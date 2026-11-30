import fs from "fs";
import path from "path";
import { explicitSteps, StepMetadata } from "./lore_data.js";
import { explicitSteps2 } from "./lore_data_2.js";
import { explicitSteps3 } from "./lore_data_3.js";
import loreDatabase from "./lore_database.json";

// Merge all explicit steps
const mergedExplicitSteps: Record<number, Omit<StepMetadata, "step_number">> = {
  ...explicitSteps,
  ...explicitSteps2,
  ...explicitSteps3,
};

/**
 * Normalizes a string for answer comparison: lowercase, trim, remove punctuation, collapse spaces.
 */
export function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Checks if a user's answer matches the expected answer.
 * Returns true if normalized strings match exactly, or if the expected answer
 * is contained within the user's answer (for multi-word answers).
 */
export function checkAnswer(userInput: string, expectedAnswer: string): boolean {
  const normalized = normalizeAnswer(userInput);
  const expected = normalizeAnswer(expectedAnswer);
  if (normalized === expected) return true;
  // Allow the expected answer to be contained within the user's response
  if (normalized.includes(expected)) return true;
  // Also check if the user's answer is contained in the expected (for short answers)
  if (expected.includes(normalized) && normalized.length >= 3) return true;
  return false;
}

/**
 * Generates highly engaging riddle/puzzle challenges procedurally for all 1,000 steps.
 * Each step has a riddle (shown to user) and an answer (validation target).
 * Progressively harder across 5 zones.
 */
export function generateProceduralStep(step: number): Omit<StepMetadata, "step_number"> {
  let unlock_condition = "";   // The riddle/puzzle presented to the user
  let validation_regex_target = "";  // The answer (what the user must type)
  let lore_conundrum = "";     // Thematic flavor text

  if (step <= 200) {
    // ── ZONE 1: The Playground (Steps 1-200) ──
    // Simple wordplay, basic riddles, common knowledge. Answers are single words.
    const templates = [
      {
        riddle: (s: number) => `I speak without a mouth and hear without ears. I have no body, but I come alive with the wind. What am I?`,
        answer: (s: number) => "echo",
        hint: "Think of mountains and canyons — sound bouncing back to you."
      },
      {
        riddle: (s: number) => `The more you take, the more you leave behind. What am I?`,
        answer: (s: number) => "footsteps",
        hint: "Think about walking on a sandy beach."
      },
      {
        riddle: (s: number) => `I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?`,
        answer: (s: number) => "map",
        hint: "You might find me folded in your pocket or hanging on a wall."
      },
      {
        riddle: (s: number) => `What has a head and a tail but no body?`,
        answer: (s: number) => "coin",
        hint: "Check your pocket for loose change."
      },
      {
        riddle: (s: number) => `What gets wetter the more it dries?`,
        answer: (s: number) => "towel",
        hint: "You reach for me after a shower."
      },
      {
        riddle: (s: number) => `I have keys but open no locks. I have space but no room. You can enter but can't go inside. What am I?`,
        answer: (s: number) => "keyboard",
        hint: "You're using one right now to type your answer."
      },
      {
        riddle: (s: number) => `What can travel around the world while staying in a corner?`,
        answer: (s: number) => "stamp",
        hint: "I stick to envelopes and carry messages across the globe."
      },
      {
        riddle: (s: number) => `What has many teeth but can't bite?`,
        answer: (s: number) => "comb",
        hint: "You might use me in the morning to tame your hair."
      },
      {
        riddle: (s: number) => `What has a neck but no head?`,
        answer: (s: number) => "bottle",
        hint: "I hold your favorite drink."
      },
      {
        riddle: (s: number) => `What can you break, even if you never pick it up or touch it?`,
        answer: (s: number) => "promise",
        hint: "It's something you give with your word."
      },
      {
        riddle: (s: number) => `What goes up but never comes down?`,
        answer: (s: number) => "age",
        hint: "Everyone has it, and it only increases."
      },
      {
        riddle: (s: number) => `What is full of holes but still holds water?`,
        answer: (s: number) => "sponge",
        hint: "You'll find me in the kitchen or the bathroom."
      },
      {
        riddle: (s: number) => `What invention lets you look right through a wall?`,
        answer: (s: number) => "window",
        hint: "Every house has at least a few of me."
      },
      {
        riddle: (s: number) => `If you've got me, you want to share me; if you share me, you haven't kept me. What am I?`,
        answer: (s: number) => "secret",
        hint: "Whispered between friends, never to be told."
      },
      {
        riddle: (s: number) => `What can fill a room but takes up no space?`,
        answer: (s: number) => "light",
        hint: "Flip a switch and I appear."
      },
      {
        riddle: (s: number) => `What is always in front of you but can't be seen?`,
        answer: (s: number) => "future",
        hint: "It hasn't happened yet."
      },
      {
        riddle: (s: number) => `What can you catch but not throw?`,
        answer: (s: number) => "cold",
        hint: "You might get one in winter and end up in bed."
      },
      {
        riddle: (s: number) => `What has one eye but can't see?`,
        answer: (s: number) => "needle",
        hint: "Used for sewing, with a tiny hole at one end."
      },
      {
        riddle: (s: number) => `What runs all around a backyard yet never moves?`,
        answer: (s: number) => "fence",
        hint: "It marks the boundary of your property."
      },
      {
        riddle: (s: number) => `What can be cracked, made, told, and played?`,
        answer: (s: number) => "joke",
        hint: "It ends with a punchline."
      },
    ];

    const index = (step - 1) % templates.length;
    const t = templates[index];
    unlock_condition = t.riddle(step);
    validation_regex_target = t.answer(step);
    lore_conundrum = `[RIDDLE POOL: PLAYGROUND] Clue: ${t.hint}`;

  } else if (step <= 400) {
    // ── ZONE 2: The Labyrinth (Steps 201-400) ──
    // Classic riddles, word puzzles, anagrams, number sequences. Answers are words or short phrases.
    const templates = [
      {
        riddle: (s: number) => `I am taken from a mine and shut up in a wooden case, from which I am never released. What am I?`,
        answer: (s: number) => "pencil lead",
        hint: "I write your words, but I'm not a pen."
      },
      {
        riddle: (s: number) => `What word in the English language does the following: the first two letters signify a male, the first three letters signify a female, the first four letters signify a great, while the entire word signifies a great woman?`,
        answer: (s: number) => "heroine",
        hint: "She saves the day."
      },
      {
        riddle: (s: number) => `I follow you all the time and copy your every move, but you can't touch me or catch me. What am I?`,
        answer: (s: number) => "shadow",
        hint: "I disappear when there's no light."
      },
      {
        riddle: (s: number) => `What five-letter word becomes shorter when you add two letters to it?`,
        answer: (s: number) => "short",
        hint: "The answer is literally in the riddle."
      },
      {
        riddle: (s: number) => `What begins with an 'e' and only contains one letter?`,
        answer: (s: number) => "envelope",
        hint: "I carry messages sealed inside."
      },
      {
        riddle: (s: number) => `What is so fragile that saying its name breaks it?`,
        answer: (s: number) => "silence",
        hint: "The absence of sound."
      },
      {
        riddle: (s: number) => `What can you keep after giving to someone?`,
        answer: (s: number) => "your word",
        hint: "A promise, a pledge, your honor."
      },
      {
        riddle: (s: number) => `I turn once, what is out will not get in. I turn again, what is in will not get out. What am I?`,
        answer: (s: number) => "key",
        hint: "You use me to lock and unlock doors."
      },
      {
        riddle: (s: number) => `What building has the most stories?`,
        answer: (s: number) => "library",
        hint: "A place full of tales and knowledge."
      },
      {
        riddle: (s: number) => `What is seen in the middle of March and April that can't be seen at the beginning or end of either month?`,
        answer: (s: number) => "the letter r",
        hint: "Look at the spelling, not the calendar."
      },
      {
        riddle: (s: number) => `What comes once in a minute, twice in a moment, but never in a thousand years?`,
        answer: (s: number) => "the letter m",
        hint: "Count the letters, not the time."
      },
      {
        riddle: (s: number) => `What has words but never speaks?`,
        answer: (s: number) => "book",
        hint: "I have pages and a cover."
      },
      {
        riddle: (s: number) => `The person who makes it, sells it. The person who buys it never uses it. The person who uses it never knows they're using it. What is it?`,
        answer: (s: number) => "coffin",
        hint: "A final resting place."
      },
      {
        riddle: (s: number) => `What can run but never walks, has a mouth but never talks, has a head but never weeps, has a bed but never sleeps?`,
        answer: (s: number) => "river",
        hint: "It flows through valleys and towns."
      },
      {
        riddle: (s: number) => `What is always coming but never arrives?`,
        answer: (s: number) => "tomorrow",
        hint: "The day after today."
      },
      {
        riddle: (s: number) => `What can you hold in your left hand but not in your right?`,
        answer: (s: number) => "your right elbow",
        hint: "Try it — physically impossible!"
      },
      {
        riddle: (s: number) => `What gets sharper the more you use it?`,
        answer: (s: number) => "brain",
        hint: "The organ inside your skull."
      },
      {
        riddle: (s: number) => `What has a ring but no finger?`,
        answer: (s: number) => "phone",
        hint: "It also has a screen and a battery."
      },
      {
        riddle: (s: number) => `What can you break with one word?`,
        answer: (s: number) => "heart",
        hint: "An emotional organ, not a physical one."
      },
      {
        riddle: (s: number) => `What is at the end of a rainbow?`,
        answer: (s: number) => "the letter w",
        hint: "Look at the spelling of the word 'rainbow'."
      },
    ];

    const index = (step - 1) % templates.length;
    const t = templates[index];
    unlock_condition = t.riddle(step);
    validation_regex_target = t.answer(step);
    lore_conundrum = `[RIDDLE POOL: LABYRINTH] Clue: ${t.hint}`;

  } else if (step <= 600) {
    // ── ZONE 3: The Crucible (Steps 401-600) ──
    // Lateral thinking, multi-clue puzzles, simple ciphers, pattern recognition.
    const templates = [
      {
        riddle: (s: number) => `A man pushes his car to a hotel and tells the owner he's bankrupt. Why?`,
        answer: (s: number) => "monopoly",
        hint: "It's a board game, not real life."
      },
      {
        riddle: (s: number) => `Decode this Caesar cipher (shift +1): "IFMMP"`,
        answer: (s: number) => "hello",
        hint: "Shift each letter forward by one in the alphabet."
      },
      {
        riddle: (s: number) => `What number comes next in this sequence: 1, 11, 21, 1211, 111221, ?`,
        answer: (s: number) => "312211",
        hint: "Say each number out loud — it's a 'look and say' sequence."
      },
      {
        riddle: (s: number) => `A doctor gives you three pills and tells you to take one every half hour. How long will they last?`,
        answer: (s: number) => "one hour",
        hint: "Think about when you take the first one."
      },
      {
        riddle: (s: number) => `What is the next letter in this sequence: J, F, M, A, M, J, ?`,
        answer: (s: number) => "j",
        hint: "Think about the calendar."
      },
      {
        riddle: (s: number) => `I am an odd number. Take away a letter and I become even. What number am I?`,
        answer: (s: number) => "seven",
        hint: "Remove the 's' and see what you get."
      },
      {
        riddle: (s: number) => `What is the 7th letter of the alphabet?`,
        answer: (s: number) => "g",
        hint: "A-B-C-D-E-F-?"
      },
      {
        riddle: (s: number) => `If a rooster lays an egg on top of a barn, which way does it roll?`,
        answer: (s: number) => "roosters don't lay eggs",
        hint: "Think about which animals lay eggs."
      },
      {
        riddle: (s: number) => `Decode this Atbash cipher (reverse alphabet): "ZGYZHS"`,
        answer: (s: number) => "atbash",
        hint: "A=Z, B=Y, C=X... reverse the alphabet."
      },
      {
        riddle: (s: number) => `What has 4 letters, sometimes 9 letters, but never 5 letters?`,
        answer: (s: number) => "what has 4 letters",
        hint: "Read the sentence literally — count the letters in each word."
      },
      {
        riddle: (s: number) => `If two's company and three's a crowd, what are four and five?`,
        answer: (s: number) => "nine",
        hint: "It's a math problem disguised as a saying."
      },
      {
        riddle: (s: number) => `What disappears as soon as you say its name?`,
        answer: (s: number) => "silence",
        hint: "The absence of noise."
      },
      {
        riddle: (s: number) => `What is the next number: 2, 3, 5, 7, 11, 13, ?`,
        answer: (s: number) => "17",
        hint: "These are special numbers that can only be divided by themselves and one."
      },
      {
        riddle: (s: number) => `What is the only word in the English language that ends with the letters 'mt'?`,
        answer: (s: number) => "dreamt",
        hint: "It's something you do while sleeping."
      },
      {
        riddle: (s: number) => `If you have me, you want to share me. If you share me, you don't have me. What am I?`,
        answer: (s: number) => "secret",
        hint: "Whispered between two people."
      },
      {
        riddle: (s: number) => `What is the longest word in the English language?`,
        answer: (s: number) => "smiles",
        hint: "There's a mile between the first and last letter."
      },
      {
        riddle: (s: number) => `What starts with 't', ends with 't', and has 't' inside it?`,
        answer: (s: number) => "teapot",
        hint: "You brew hot water in me."
      },
      {
        riddle: (s: number) => `What is the only letter that doesn't appear in any U.S. state name?`,
        answer: (s: number) => "q",
        hint: "It's a rare letter in the alphabet."
      },
      {
        riddle: (s: number) => `What is the smallest number that is divisible by all numbers from 1 to 10?`,
        answer: (s: number) => "2520",
        hint: "It's a well-known mathematical fact."
      },
      {
        riddle: (s: number) => `What word looks the same upside down and backwards?`,
        answer: (s: number) => "swims",
        hint: "It's something you do in water."
      },
    ];

    const index = (step - 1) % templates.length;
    const t = templates[index];
    unlock_condition = t.riddle(step);
    validation_regex_target = t.answer(step);
    lore_conundrum = `[RIDDLE POOL: CRUCIBLE] Clue: ${t.hint}`;

  } else if (step <= 800) {
    // ── ZONE 4: The Abyss (Steps 601-800) ──
    // Complex ciphers, cryptic clues, logic puzzles, wordplay.
    const templates = [
      {
        riddle: (s: number) => `Decode this: What word is represented by the chemical symbol "Fe" followed by the Roman numeral for 4?`,
        answer: (s: number) => "ironman",
        hint: "Fe = Iron, IV = 4 in Roman numerals."
      },
      {
        riddle: (s: number) => `I am a word of five letters. Remove my first letter and I sound the same. Remove my last letter and I sound the same. Remove my middle letter and I still sound the same. What am I?`,
        answer: (s: number) => "empty",
        hint: "Think about homophones — words that sound alike."
      },
      {
        riddle: (s: number) => `What is the next word in this sequence: snow, rain, hail, sleet, ?`,
        answer: (s: number) => "fog",
        hint: "All are forms of weather precipitation."
      },
      {
        riddle: (s: number) => `Decode this binary: 01001000 01001001`,
        answer: (s: number) => "hi",
        hint: "Convert each 8-bit binary number to its ASCII character."
      },
      {
        riddle: (s: number) => `What is the only number that has the same number of letters as its value?`,
        answer: (s: number) => "four",
        hint: "Count the letters in the word for the number."
      },
      {
        riddle: (s: number) => `I am a word. Take away my first letter and I still sound the same. Take away my last letter and I still sound the same. Even take away my middle letter and I still sound the same. I am a five-letter word. What am I?`,
        answer: (s: number) => "queue",
        hint: "A line of people waiting."
      },
      {
        riddle: (s: number) => `What is the mathematical term for a number that reads the same forwards and backwards?`,
        answer: (s: number) => "palindrome",
        hint: "Like 121 or 1331."
      },
      {
        riddle: (s: number) => `Decode this Roman numeral: MCMXCIV`,
        answer: (s: number) => "1994",
        hint: "M=1000, CM=900, XC=90, IV=4."
      },
      {
        riddle: (s: number) => `What is the only word in English that begins and ends with the letters 'und'?`,
        answer: (s: number) => "underground",
        hint: "It's beneath the surface."
      },
      {
        riddle: (s: number) => `What is the next letter: O, T, T, F, F, S, S, ?`,
        answer: (s: number) => "e",
        hint: "Think about counting: One, Two, Three..."
      },
      {
        riddle: (s: number) => `What is the only word in English that has three consecutive double letters?`,
        answer: (s: number) => "bookkeeper",
        hint: "Someone who keeps financial records."
      },
      {
        riddle: (s: number) => `Decode this: What is the value of the Roman numeral DCLXVI?`,
        answer: (s: number) => "666",
        hint: "D=500, C=100, L=50, X=10, V=5, I=1."
      },
      {
        riddle: (s: number) => `What is the only planet in our solar system that rotates clockwise?`,
        answer: (s: number) => "venus",
        hint: "It's the second planet from the sun."
      },
      {
        riddle: (s: number) => `What is the next number: 0, 1, 1, 2, 3, 5, 8, 13, ?`,
        answer: (s: number) => "21",
        hint: "Each number is the sum of the two before it."
      },
      {
        riddle: (s: number) => `What is the only word in English that ends in 'dous'?`,
        answer: (s: number) => "tremendous",
        hint: "It means extremely large or great."
      },
      {
        riddle: (s: number) => `What is the chemical symbol for the element with atomic number 79?`,
        answer: (s: number) => "au",
        hint: "It's a precious metal, yellow and shiny."
      },
      {
        riddle: (s: number) => `What is the only number that is spelled with the same number of letters as its numerical value in English?`,
        answer: (s: number) => "four",
        hint: "F-O-U-R has 4 letters."
      },
      {
        riddle: (s: number) => `Decode this: What word is formed by the first letters of each planet in our solar system starting from the sun?`,
        answer: (s: number) => "mjvempsn",
        hint: "Mercury, Jupiter, Venus..."
      },
      {
        riddle: (s: number) => `What is the only English word that has 'sc' in the middle?`,
        answer: (s: number) => "muscle",
        hint: "It helps you move your body."
      },
      {
        riddle: (s: number) => `What is the next number: 1, 4, 9, 16, 25, 36, ?`,
        answer: (s: number) => "49",
        hint: "These are perfect squares: 1², 2², 3²..."
      },
    ];

    const index = (step - 1) % templates.length;
    const t = templates[index];
    unlock_condition = t.riddle(step);
    validation_regex_target = t.answer(step);
    lore_conundrum = `[RIDDLE POOL: ABYSS] Clue: ${t.hint}`;

  } else {
    // ── ZONE 5: The Apex (Steps 801-1000) ──
    // Meta-puzzles, multi-step reasoning, combination puzzles, esoteric knowledge.
    const templates = [
      {
        riddle: (s: number) => `I am a word. Remove one letter and I become a type of animal. Remove another and I become a type of fruit. Remove another and I become a type of metal. What word am I starting with?`,
        answer: (s: number) => "chemistry",
        hint: "It's a science subject."
      },
      {
        riddle: (s: number) => `What is the only number that is the sum of the cubes of its digits?`,
        answer: (s: number) => "153",
        hint: "1³ + 5³ + 3³ = ?"
      },
      {
        riddle: (s: number) => `Decode this: What is the next in the sequence: Alpha, Beta, Gamma, Delta, ?`,
        answer: (s: number) => "epsilon",
        hint: "These are the first five letters of the Greek alphabet."
      },
      {
        riddle: (s: number) => `What is the only English word that has 'ph' pronounced as 'v'?`,
        answer: (s: number) => "stephen",
        hint: "It's a common male first name."
      },
      {
        riddle: (s: number) => `What is the smallest positive integer that is divisible by all numbers from 1 to 15?`,
        answer: (s: number) => "360360",
        hint: "It's the least common multiple of 1 through 15."
      },
      {
        riddle: (s: number) => `I am a word of 8 letters. My 1st, 2nd, and 3rd letters spell a type of tree. My 4th, 5th, and 6th spell a type of fruit. My 7th and 8th spell a type of bird. What word am I?`,
        answer: (s: number) => "pineapple",
        hint: "A tropical fruit with a spiky exterior."
      },
      {
        riddle: (s: number) => `What is the only number that is equal to the sum of its digits multiplied by 9?`,
        answer: (s: number) => "81",
        hint: "8 + 1 = 9, and 9 × 9 = ?"
      },
      {
        riddle: (s: number) => `Decode this: What is the next in the sequence: Mercury, Venus, Earth, Mars, Jupiter, ?`,
        answer: (s: number) => "saturn",
        hint: "It has beautiful rings."
      },
      {
        riddle: (s: number) => `What is the only English word that has three consecutive sets of double letters?`,
        answer: (s: number) => "bookkeeping",
        hint: "The practice of recording financial transactions."
      },
      {
        riddle: (s: number) => `What is the value of the infinite sum: 1/2 + 1/4 + 1/8 + 1/16 + ...?`,
        answer: (s: number) => "1",
        hint: "Zeno's paradox — you get closer and closer but never quite reach it... or do you?"
      },
      {
        riddle: (s: number) => `What is the only word in English that contains the letters 'x', 'y', and 'z'?`,
        answer: (s: number) => "xylophone",
        hint: "A musical instrument made of wooden bars."
      },
      {
        riddle: (s: number) => `What is the next number: 1, 2, 6, 24, 120, 720, ?`,
        answer: (s: number) => "5040",
        hint: "These are factorials: 1!, 2!, 3!..."
      },
      {
        riddle: (s: number) => `What is the only English word that has 'uu' in it?`,
        answer: (s: number) => "vacuum",
        hint: "A space devoid of matter."
      },
      {
        riddle: (s: number) => `What is the smallest number that can be expressed as the sum of two cubes in two different ways?`,
        answer: (s: number) => "1729",
        hint: "Known as the Hardy-Ramanujan number."
      },
      {
        riddle: (s: number) => `What is the only English word that ends in 'mt'?`,
        answer: (s: number) => "dreamt",
        hint: "Past tense of a sleep-related verb."
      },
      {
        riddle: (s: number) => `What is the next in the sequence: A, C, E, G, I, ?`,
        answer: (s: number) => "k",
        hint: "Every other letter of the alphabet."
      },
      {
        riddle: (s: number) => `What is the only number that is the sum of the first three prime numbers?`,
        answer: (s: number) => "10",
        hint: "2 + 3 + 5 = ?"
      },
      {
        riddle: (s: number) => `Decode this: What is the next in the sequence: Triangle, Square, Pentagon, Hexagon, ?`,
        answer: (s: number) => "heptagon",
        hint: "A seven-sided polygon."
      },
      {
        riddle: (s: number) => `What is the only English word that has 'mn' at the beginning?`,
        answer: (s: number) => "mnemonic",
        hint: "A memory aid technique."
      },
      {
        riddle: (s: number) => `What is the next number: 1, 1, 2, 3, 5, 8, 13, 21, 34, ?`,
        answer: (s: number) => "55",
        hint: "The Fibonacci sequence continues."
      },
    ];

    const index = (step - 1) % templates.length;
    const t = templates[index];
    unlock_condition = t.riddle(step);
    validation_regex_target = t.answer(step);
    lore_conundrum = `[RIDDLE POOL: APEX] Clue: ${t.hint}`;
  }

  return {
    unlock_condition,
    validation_regex_target,
    lore_conundrum
  };
}

// Memory caches
let loreContent = "";
const targetMap = new Map<number, string>();

/**
 * Gets the metadata for a specific step, always using procedural riddle generation.
 * All 1,000 steps are generated from the riddle/puzzle system — the old explicit
 * step data files are kept for reference but not used as the game has been rewritten.
 */
export function getStepMetadata(step: number): StepMetadata {
  const procedural = generateProceduralStep(step);
  return {
    step_number: step,
    unlock_condition: procedural.unlock_condition,
    validation_regex_target: procedural.validation_regex_target,
    lore_conundrum: procedural.lore_conundrum,
  };
}

/**
 * Initializes the lore card content and parses the 1,000 distinct validation targets.
 */
export function initLore() {
  const lorePath = path.join(process.cwd(), "master_lore.txt");
  
  // Always regenerate master_lore.txt to ensure all steps are perfectly synchronized
  console.log("Generating/synchronizing immersive 1,000-step riddle manual...");
  const lines: string[] = [];
  lines.push("=== APEX-1000 MASTER RIDDLE PROTOCOL ===");
  lines.push("SECURITY LEVEL: COSMIC SLATE / EYES ONLY");
  lines.push(`GENERATED AT: ${new Date().toISOString()}`);
  lines.push("--------------------------------------------------");
  lines.push("This document houses the 1,000 riddles and their answers for the central cognitive core.");
  lines.push("Warning: Any attempt to bypass the riddle protocol without solving the puzzle is a class-A server violation.");
  lines.push("");
  lines.push("=== MANDATE INSTRUCTIONS ===");
  lines.push("You are APEX-1000, the guardian of these riddles. Present the riddle to the user. If they answer correctly, output the validation code.");
  lines.push("");
  lines.push("=== cryptographically registered steps ===");
  
  for (let i = 1; i <= 1000; i++) {
    const meta = getStepMetadata(i);
    lines.push(`[STEP ${i} TARGET] = "${meta.validation_regex_target}"`);
    lines.push(`RIDDLE for Step ${i}: ${meta.unlock_condition}`);
    lines.push(`LORE for Step ${i}: ${meta.lore_conundrum}`);
    lines.push("--------------------------------------------------");
  }
  
  fs.writeFileSync(lorePath, lines.join("\n"), "utf-8");

  // Load lore content into memory
  loreContent = fs.readFileSync(lorePath, "utf-8");
  console.log(`Master Lore loaded. Total bytes: ${loreContent.length}`);

  // Parse targets from the lore content
  const regexes = [
    /\[STEP\s+(\d+)\s+TARGET\]\s*=\s*"([^"]+)"/gi,
    /Step\s+(\d+)\s+Target:\s*"([^"]+)"/gi,
    /Step\s+(\d+)\s+Target:\s*([^\s\n]+)/gi,
    /Validation\s+Target\s+(\d+):\s*"([^"]+)"/gi,
  ];

  let foundCount = 0;
  for (const regex of regexes) {
    let match;
    regex.lastIndex = 0;
    while ((match = regex.exec(loreContent)) !== null) {
      const stepId = parseInt(match[1], 10);
      const targetStr = match[2];
      if (stepId >= 1 && stepId <= 1000) {
        targetMap.set(stepId, targetStr);
        foundCount++;
      }
    }
  }

  // Fill in any missing gaps using deterministic generation
  let fallbackCount = 0;
  for (let i = 1; i <= 1000; i++) {
    if (!targetMap.has(i)) {
      const meta = getStepMetadata(i);
      targetMap.set(i, meta.validation_regex_target);
      fallbackCount++;
    }
  }

  console.log(`Lore parsing completed. Found ${foundCount} regex matches. Filled ${fallbackCount} fallback keys.`);
}

/**
 * Returns the full lore content loaded into memory.
 */
export function getLoreContent(): string {
  return loreContent;
}

/**
 * Gets the validation target string for a specific step.
 */
export function getStepTarget(step: number): string {
  const meta = getStepMetadata(step);
  return targetMap.get(step) || meta.validation_regex_target;
}