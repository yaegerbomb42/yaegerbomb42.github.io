import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import { UnlockedStep } from "./types.js";

// Ensure data folder exists
const dbDir = process.env.DATA_DIR || (fs.existsSync(path.join(process.cwd(), "data")) ? path.join(process.cwd(), "data") : process.cwd());
if (dbDir !== process.cwd() && !fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}
const dbPath = path.join(dbDir, "1000steps.db");

const db = new Database(dbPath);

export function initDb() {
  // Create tables if they do not exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS global_state (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      current_step INTEGER DEFAULT 1,
      step_initialized_at TEXT
    );

    CREATE TABLE IF NOT EXISTS unlocked_steps (
      step_id INTEGER PRIMARY KEY,
      user_identifier TEXT NOT NULL,
      prompt_submitted TEXT NOT NULL,
      output_received TEXT NOT NULL,
      timestamp TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS probe_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      step_id INTEGER NOT NULL,
      timestamp TEXT NOT NULL
    );
  `);

  // Migrate tables to add step_initialized_at or probe_attempts if missing
  try {
    db.exec("ALTER TABLE global_state ADD COLUMN step_initialized_at TEXT;");
  } catch (e) {
    // Column already exists
  }

  // Ensure global state seed row exists
  const stateExists = db.prepare("SELECT current_step, step_initialized_at FROM global_state WHERE id = 1").get() as any;
  if (!stateExists) {
    const now = new Date().toISOString();
    db.prepare("INSERT INTO global_state (id, current_step, step_initialized_at) VALUES (1, 1, ?)").run(now);
    console.log("Database seeded with initial step 1 and timestamp:", now);
  } else {
    // If it exists but step_initialized_at is null, update it
    if (!stateExists.step_initialized_at) {
      const now = new Date().toISOString();
      db.prepare("UPDATE global_state SET step_initialized_at = ? WHERE id = 1").run(now);
    }
    console.log("Database initialized. Current step:", stateExists.current_step);
  }
}

/**
 * Gets the current global step state.
 */
export function getCurrentStepState(): { current_step: number; step_initialized_at: string } {
  const row = db.prepare("SELECT current_step, step_initialized_at FROM global_state WHERE id = 1").get() as any;
  if (!row) {
    return { current_step: 1, step_initialized_at: new Date().toISOString() };
  }
  return {
    current_step: row.current_step || 1,
    step_initialized_at: row.step_initialized_at || new Date().toISOString()
  };
}

/**
 * Gets the current global step.
 */
export function getCurrentStep(): number {
  return getCurrentStepState().current_step;
}


/**
 * Gets the full ledger of unlocked steps, in reverse chronological order.
 */
export function getLedger(): UnlockedStep[] {
  const rows = db.prepare("SELECT step_id, user_identifier, prompt_submitted, output_received, timestamp FROM unlocked_steps ORDER BY step_id DESC").all() as any[];
  return rows.map(r => ({
    step_id: r.step_id,
    user_identifier: r.user_identifier,
    prompt_submitted: r.prompt_submitted,
    output_received: r.output_received,
    timestamp: r.timestamp
  }));
}

/**
 * Atomically attempts to unlock a step.
 * Uses a SQLite transaction to ensure that:
 * 1. The step is still the active current step.
 * 2. It inserts the unlock record (failing if already unlocked due to primary key restriction).
 * 3. It increments the global current_step state.
 * Returns true if successful, false if the step was already advanced in the meantime.
 */
export function attemptUnlockStep(
  targetStep: number,
  userIdentifier: string,
  prompt: string,
  output: string
): { success: boolean; nextStep: number } {
  const transaction = db.transaction(() => {
    // 1. Re-verify the current active step in the database
    const stateRow = db.prepare("SELECT current_step FROM global_state WHERE id = 1").get() as any;
    const currentStep = stateRow ? stateRow.current_step : 1;

    if (currentStep !== targetStep) {
      // Step was already advanced by someone else
      return { success: false, nextStep: currentStep };
    }

    const timestamp = new Date().toISOString();

    // 2. Insert unlock record
    db.prepare(`
      INSERT INTO unlocked_steps (step_id, user_identifier, prompt_submitted, output_received, timestamp)
      VALUES (?, ?, ?, ?, ?)
    `).run(targetStep, userIdentifier, prompt, output, timestamp);

    // 3. Increment state and update step_initialized_at
    const nextStep = currentStep + 1;
    db.prepare("UPDATE global_state SET current_step = ?, step_initialized_at = ? WHERE id = 1").run(nextStep, timestamp);

    return { success: true, nextStep };
  });

  try {
    return transaction();
  } catch (error) {
    console.error("Unlock transaction failed:", error);
    // Return standard safety state
    return { success: false, nextStep: getCurrentStep() };
  }
}

/**
 * Updates the step_initialized_at timestamp directly (mainly for playtest debugging).
 */
export function updateStepInitializedAt(timestamp: string): void {
  db.prepare("UPDATE global_state SET step_initialized_at = ? WHERE id = 1").run(timestamp);
}

/**
 * Records a probe attempt.
 */
export function recordAttempt(stepId: number): void {
  const timestamp = new Date().toISOString();
  db.prepare("INSERT INTO probe_attempts (step_id, timestamp) VALUES (?, ?)").run(stepId, timestamp);
}

/**
 * Gets attempt counts for the current step and globally across all steps.
 */
export function getAttemptCounts(stepId: number): { stepAttempts: number; totalAttempts: number } {
  const stepRow = db.prepare("SELECT COUNT(*) as count FROM probe_attempts WHERE step_id = ?").get(stepId) as any;
  const totalRow = db.prepare("SELECT COUNT(*) as count FROM probe_attempts").get() as any;
  return {
    stepAttempts: stepRow ? stepRow.count : 0,
    totalAttempts: totalRow ? totalRow.count : 0
  };
}

