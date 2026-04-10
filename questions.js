const questionPool = [
  {
    category: "Main Idea",
    difficulty: 1,
    question: "What is the main idea of a passage?",
    choices: [
      "A small detail",
      "The author's main message",
      "The title only",
      "The last sentence"
    ],
    correct: 1,
    explanation: "Main idea = the overall point the author is making."
  },

  {
    category: "Main Idea",
    difficulty: 2,
    question: "Which is usually the BEST place to look for the main idea?",
    choices: [
      "First paragraph and conclusion",
      "Only the middle paragraph",
      "Only the title",
      "Only the first sentence"
    ],
    correct: 0,
    explanation: "GED passages often introduce the topic early and summarize it near the end."
  },

  {
    category: "Tone & Purpose",
    difficulty: 1,
    question: "If an author uses calm facts and no emotional words, the tone is most likely:",
    choices: ["Angry", "Neutral", "Sarcastic", "Excited"],
    correct: 1,
    explanation: "Neutral tone = factual and balanced writing."
  },

  {
    category: "Tone & Purpose",
    difficulty: 2,
    question: "What is the author's purpose if they want you to agree with them?",
    choices: ["To entertain", "To inform", "To persuade", "To confuse"],
    correct: 2,
    explanation: "Persuasion tries to convince the reader."
  },

  {
    category: "Grammar",
    difficulty: 1,
    question: "Choose the correct sentence:",
    choices: [
      "Their going to the park.",
      "There going to the park.",
      "They're going to the park.",
      "Theyre going to the park."
    ],
    correct: 2,
    explanation: "They're = they are."
  },

  {
    category: "Grammar",
    difficulty: 2,
    question: "Choose the sentence with correct punctuation:",
    choices: [
      "I bought milk bread and eggs.",
      "I bought milk, bread, and eggs.",
      "I bought, milk bread and eggs.",
      "I bought milk bread, and eggs."
    ],
    correct: 1,
    explanation: "Commas separate items in a list."
  },

  {
    category: "Inference",
    difficulty: 1,
    question: "What does it mean to make an inference?",
    choices: [
      "To copy a sentence",
      "To guess randomly",
      "To make a conclusion based on evidence",
      "To skip the passage"
    ],
    correct: 2,
    explanation: "Inference = logical conclusion using clues."
  },

  {
    category: "Inference",
    difficulty: 2,
    question: "A passage says: 'The sky was dark and thunder shook the windows.' What can you infer?",
    choices: [
      "It is sunny outside",
      "A storm is happening",
      "It is snowing",
      "The power is off"
    ],
    correct: 1,
    explanation: "Dark sky + thunder suggests a storm."
  },

  {
    category: "Editing",
    difficulty: 2,
    question: "Which revision fixes the run-on sentence?",
    choices: [
      "She studied hard she passed the test.",
      "She studied hard; she passed the test.",
      "She studied hard she, passed the test.",
      "She studied hard passed the test."
    ],
    correct: 1,
    explanation: "A semicolon correctly joins two independent clauses."
  },

  {
    category: "Extended Response",
    difficulty: 3,
    question: "What is the best thesis statement for a GED essay?",
    choices: [
      "I think both sides are interesting.",
      "Argument 1 is stronger because it uses more facts and clearer reasoning.",
      "This passage is confusing.",
      "Everyone should agree with me."
    ],
    correct: 1,
    explanation: "A thesis must clearly state which argument is stronger and why."
  },

  {
    category: "Vocabulary",
    difficulty: 3,
    question: "In the sentence 'The policy was vague,' the word 'vague' most nearly means:",
    choices: ["Clear", "Confusing or unclear", "Exciting", "Perfect"],
    correct: 1,
    explanation: "Vague means not specific or unclear."
  },

  {
    category: "Evidence",
    difficulty: 3,
    question: "What is the BEST way to support your answer on a GED reading question?",
    choices: [
      "Pick the answer that sounds best",
      "Use a sentence from the passage as proof",
      "Use your personal opinion",
      "Skip the question"
    ],
    correct: 1,
    explanation: "GED answers must be supported by passage evidence."
  }
];