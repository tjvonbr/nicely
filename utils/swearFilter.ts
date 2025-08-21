// List of common swear words to filter out
const SWEAR_WORDS = [
  'fuck', 'shit', 'bitch', 'ass', 'damn', 'hell', 'crap', 'piss', 'dick', 'cock',
  'pussy', 'cunt', 'whore', 'slut', 'bastard', 'motherfucker', 'fucker', 'shithead',
  'asshole', 'dumbass', 'jackass', 'fuckface', 'fuckwit', 'fuckoff', 'fuckyou',
  'fucking', 'fucked', 'fucks', 'shitting', 'shitted', 'shits', 'bitching', 'bitched',
  'bitches', 'asshole', 'assholes', 'damning', 'damned', 'hellish', 'crap', 'craps',
  'pissing', 'pissed', 'dicking', 'dicked', 'cocking', 'cocked', 'cunting', 'cunted',
  'whoring', 'whored', 'slutting', 'slutted', 'bastarding', 'bastarded'
];

// Function to check if a message contains swear words
export function containsSwearWords(message: string): boolean {
  const lowerMessage = message.toLowerCase();
  return SWEAR_WORDS.some(word => lowerMessage.includes(word));
}

// Function to get a random warning message
export function getWarningMessage(): string {
  const warnings = [
    "Please use nicer language! 😊",
    "Let's keep it friendly! 🌟",
    "That's not very nice language! 💫",
    "How about we rephrase that more politely? ✨",
    "Remember to be kind with your words! 🌈",
    "Let's communicate respectfully! 🎯",
    "That language isn't appropriate here! 🌸",
    "Please choose kinder words! 🦋"
  ];
  
  return warnings[Math.floor(Math.random() * warnings.length)];
}

// Function to clean a message (remove swear words)
export function cleanMessage(message: string): string {
  let cleanedMessage = message;
  SWEAR_WORDS.forEach(word => {
    const regex = new RegExp(word, 'gi');
    cleanedMessage = cleanedMessage.replace(regex, '*'.repeat(word.length));
  });
  return cleanedMessage;
} 