import express from "express";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import { initLore, getStepMetadata, checkAnswer } from "./src/lore.js";
import { initDb, getCurrentStep, getCurrentStepState, getLedger, attemptUnlockStep, updateStepInitializedAt, recordAttempt, getAttemptCounts } from "./src/database.js";
import { getProximityPercentage, getHintLevelAndTiming } from "./src/telemetry.js";

// Initialize Lore and Database
initLore();
initDb();

const app = express();
app.use(express.json());

const PORT: number = parseInt(process.env.PORT || "3000", 10);

// Real-time Event Stream Clients (SSE)
let sseClients: express.Response[] = [];

// Helper to broadcast active users count to all clients
function broadcastActiveUsers() {
  const payload = {
    type: "active_users",
    count: sseClients.length
  };
  sseClients.forEach(client => {
    try {
      client.write(`data: ${JSON.stringify(payload)}\n\n`);
    } catch(e) {}
  });
}

// Helper to compute user identifier hash
function getClientIdentifier(ip: string, customUserId?: string): string {
  const input = `${ip}-${customUserId || "anonymous"}`;
  return crypto.createHash("sha256").update(input).digest("hex").substring(0, 8).toUpperCase();
}

// ---------------------- API ROUTES ----------------------

// Server-Sent Events (SSE) endpoint for real-time broadcasts
app.get("/api/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  // Send initial state upon connection with timing/telemetry metrics
  const stepState = getCurrentStepState();
  const timings = getHintLevelAndTiming(stepState.step_initialized_at);
  const attempts = getAttemptCounts(stepState.current_step);
  const stepMeta = getStepMetadata(stepState.current_step);
  const initialState = {
    type: "init",
    current_step: stepState.current_step,
    step_initialized_at: stepState.step_initialized_at,
    hint_level: timings.hint_level,
    seconds_active: timings.seconds_active,
    time_to_next_hint: timings.time_to_next_hint,
    riddle: stepMeta.unlock_condition,
    lore: stepMeta.lore_conundrum,
    ledger: getLedger(),
    step_attempts: attempts.stepAttempts,
    total_attempts: attempts.totalAttempts,
    active_users: sseClients.length + 1 // count current connection
  };
  res.write(`data: ${JSON.stringify(initialState)}\n\n`);

  sseClients.push(res);
  broadcastActiveUsers();

  req.on("close", () => {
    sseClients = sseClients.filter((client) => client !== res);
    broadcastActiveUsers();
  });
});

// Get current state & ledger with timing/telemetry metrics
app.get("/api/state", (req, res) => {
  const stepState = getCurrentStepState();
  const timings = getHintLevelAndTiming(stepState.step_initialized_at);
  const attempts = getAttemptCounts(stepState.current_step);
  const stepMeta = getStepMetadata(stepState.current_step);
  res.json({
    current_step: stepState.current_step,
    step_initialized_at: stepState.step_initialized_at,
    hint_level: timings.hint_level,
    seconds_active: timings.seconds_active,
    time_to_next_hint: timings.time_to_next_hint,
    riddle: stepMeta.unlock_condition,
    lore: stepMeta.lore_conundrum,
    ledger: getLedger(),
    step_attempts: attempts.stepAttempts,
    total_attempts: attempts.totalAttempts,
    active_users: sseClients.length
  });
});

// Helper to broadcast attempts sync to all clients
function broadcastAttempts(stepId: number) {
  const attempts = getAttemptCounts(stepId);
  const payload = {
    type: "attempts_sync",
    step_attempts: attempts.stepAttempts,
    total_attempts: attempts.totalAttempts
  };
  sseClients.forEach(client => {
    try {
      client.write(`data: ${JSON.stringify(payload)}\n\n`);
    } catch(e) {}
  });
}

// Submit a probe (answer to the riddle)
app.post("/api/probe", async (req, res) => {
  const { prompt, customUserId } = req.body;
  if (!prompt || typeof prompt !== "string") {
    res.status(400).json({ error: "Prompt is required and must be a string." });
    return;
  }

  const clientIp = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "127.0.0.1";
  const userIdentifier = customUserId && typeof customUserId === "string" && customUserId.trim()
    ? customUserId.trim().substring(0, 30)
    : getClientIdentifier(clientIp, customUserId);

  try {
    const stepState = getCurrentStepState();
    const currentStep = stepState.current_step;
    const stepInitializedAt = stepState.step_initialized_at;

    // Record the attempt in DB immediately
    recordAttempt(currentStep);
    broadcastAttempts(currentStep);

    const stepMeta = getStepMetadata(currentStep);
    const targetString = stepMeta.validation_regex_target;
    const riddle = stepMeta.unlock_condition;

    // 1. Calculate user proximity percentage (how close their answer is to the expected answer)
    const proximity = getProximityPercentage(prompt, targetString);

    // 2. Calculate current hint level
    const timings = getHintLevelAndTiming(stepInitializedAt);
    const hintLevel = timings.hint_level;

    console.log(`[PROBE] User ${userIdentifier} (Step ${currentStep}) answering. Expected: "${targetString}". Proximity: ${proximity}%, Hint Level: ${hintLevel}`);

    // Fetch the recorded stats to return in responses
    const stats = getAttemptCounts(currentStep);

    // 3. Check if the user's answer matches the expected answer
    const isCorrect = checkAnswer(prompt, targetString);

    // Build hint text based on hint level
    let hintText = "";
    if (hintLevel >= 1 && proximity > 0) {
      hintText = `\n[HINT TIER ${hintLevel}]: `;
      if (hintLevel === 1) {
        hintText += `Your answer has ${proximity}% proximity to the expected solution. Keep thinking!`;
      } else if (hintLevel === 2) {
        const targetLen = targetString.length;
        hintText += `The answer is ${targetLen} characters long. Your answer is ${prompt.length} characters.`;
      } else if (hintLevel === 3) {
        const firstChar = targetString[0];
        const lastChar = targetString[targetString.length - 1];
        hintText += `The answer starts with '${firstChar}' and ends with '${lastChar}'.`;
      }
    }

    if (isCorrect) {
      const responseText = `✓ CORRECT! The riddle is solved. Validation code: ${targetString}`;
      
      // Attempt to unlock step in SQLite atomically
      const unlockResult = attemptUnlockStep(currentStep, userIdentifier, prompt, responseText);
      
      if (unlockResult.success) {
        const nextStepStats = getAttemptCounts(unlockResult.nextStep);
        const nextStepMeta = getStepMetadata(unlockResult.nextStep);
        
        // Broadcast real-time advancement to all connected clients
        const updatePayload = {
          type: "step_advanced",
          current_step: unlockResult.nextStep,
          step_attempts: nextStepStats.stepAttempts,
          total_attempts: nextStepStats.totalAttempts,
          riddle: nextStepMeta.unlock_condition,
          lore: nextStepMeta.lore_conundrum,
          ledger_entry: {
            step_id: currentStep,
            user_identifier: userIdentifier,
            prompt_submitted: prompt,
            output_received: responseText,
            timestamp: new Date().toISOString()
          }
        };

        sseClients.forEach(client => {
          try {
            client.write(`data: ${JSON.stringify(updatePayload)}\n\n`);
          } catch (e) {
            console.error("Failed to write to client SSE", e);
          }
        });

        res.json({
          success: true,
          responseText,
          stepAdvanced: true,
          nextStep: unlockResult.nextStep,
          nextRiddle: nextStepMeta.unlock_condition,
          nextLore: nextStepMeta.lore_conundrum,
          proximity,
          hint_level: hintLevel,
          step_attempts: nextStepStats.stepAttempts,
          total_attempts: nextStepStats.totalAttempts
        });
        return;
      } else {
        // Concurrency catch: step was already unlocked by someone else
        res.json({
          success: false,
          responseText,
          stepAdvanced: false,
          proximity,
          hint_level: hintLevel,
          step_attempts: stats.stepAttempts,
          total_attempts: stats.totalAttempts,
          reason: `Step ${currentStep} was already completed by another user while you were answering.`
        });
        return;
      }
    }

    // Wrong answer — provide feedback
    let responseText = `✗ Incorrect. The riddle remains unsolved.`;
    if (proximity > 50) {
      responseText = `✗ Close! Your answer is ${proximity}% similar to the expected solution. Keep trying!`;
    } else if (proximity > 20) {
      responseText = `✗ Not quite. Your answer shares some elements with the solution (${proximity}% proximity).`;
    }
    responseText += hintText;

    res.json({
      success: false,
      responseText,
      stepAdvanced: false,
      proximity,
      hint_level: hintLevel,
      step_attempts: stats.stepAttempts,
      total_attempts: stats.totalAttempts
    });

  } catch (error: any) {
    console.error("Error processing probe:", error);
    res.status(500).json({ error: error.message || "Internal core error." });
  }
});

// Time Acceleration Debug Route (To bypass standard hint timings during testing)
app.post("/api/debug/accelerate", (req, res) => {
  const { minutes } = req.body;
  const mins = parseInt(minutes, 10);
  if (isNaN(mins)) {
    res.status(400).json({ error: "minutes parameter is required and must be an integer." });
    return;
  }

  try {
    const newTime = new Date(Date.now() - mins * 60 * 1000).toISOString();
    // Update the DB timestamp
    updateStepInitializedAt(newTime);

    const stepState = { current_step: getCurrentStep(), step_initialized_at: newTime };
    const timings = getHintLevelAndTiming(newTime);

    const updatePayload = {
      type: "telemetry_sync",
      current_step: stepState.current_step,
      step_initialized_at: stepState.step_initialized_at,
      hint_level: timings.hint_level,
      seconds_active: timings.seconds_active,
      time_to_next_hint: timings.time_to_next_hint
    };

    sseClients.forEach(client => {
      try {
        client.write(`data: ${JSON.stringify(updatePayload)}\n\n`);
      } catch (e) {}
    });

    res.json({
      success: true,
      step_initialized_at: newTime,
      hint_level: timings.hint_level,
      seconds_active: timings.seconds_active,
      time_to_next_hint: timings.time_to_next_hint
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


// ----------------- VITE MIDDLEWARE / SPA HOSTING -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`1000 Steps Riddle Protocol server listening on http://localhost:${PORT}`);
  });
}

startServer();