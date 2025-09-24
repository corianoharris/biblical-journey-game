// Content loader utility that fetches custom or default content
import { gameContentDB, DEFAULT_CONTENT, AGE_RANGES } from './indexedDB';

export class ContentLoader {
  constructor() {
    this.initialized = false;
  }

  async init() {
    if (!this.initialized) {
      await gameContentDB.init();
      this.initialized = true;
    }
  }

  async getHangmanWords(level, ageRange = 'ages-4-6') {
    await this.init();
    
    try {
      // Try to get custom content first
      const customWords = await gameContentDB.getHangmanWords(level, ageRange);
      
      if (customWords.length > 0) {
        console.log(`Using custom hangman words for Level ${level}, ${ageRange}`);
        return customWords.map(item => item.word);
      }
      
      // Fall back to default content
      const defaultWords = DEFAULT_CONTENT[ageRange]?.hangmanWords?.[level];
      if (defaultWords) {
        console.log(`Using default hangman words for Level ${level}, ${ageRange}`);
        return defaultWords;
      }
      
      // Ultimate fallback - return basic words
      console.warn(`No content found for Level ${level}, ${ageRange}. Using fallback words.`);
      return this.getFallbackHangmanWords(level);
    } catch (error) {
      console.error('Error loading hangman words:', error);
      return this.getFallbackHangmanWords(level);
    }
  }

  async getTriviaQuestions(level, ageRange = 'ages-4-6') {
    await this.init();
    
    try {
      // Try to get custom content first
      const customQuestions = await gameContentDB.getTriviaQuestions(level, ageRange);
      
      if (customQuestions.length > 0) {
        console.log(`Using custom trivia questions for Level ${level}, ${ageRange}`);
        return customQuestions.map(item => ({
          question: item.question,
          options: item.options,
          correct: item.correct,
          explanation: item.explanation || `This is the correct answer for the question about ${item.question.split('?')[0].toLowerCase()}.`
        }));
      }
      
      // Fall back to default content
      const defaultQuestions = DEFAULT_CONTENT[ageRange]?.triviaQuestions?.[level];
      if (defaultQuestions) {
        console.log(`Using default trivia questions for Level ${level}, ${ageRange}`);
        return defaultQuestions;
      }
      
      // Ultimate fallback - return basic questions
      console.warn(`No content found for Level ${level}, ${ageRange}. Using fallback questions.`);
      return this.getFallbackTriviaQuestions(level);
    } catch (error) {
      console.error('Error loading trivia questions:', error);
      return this.getFallbackTriviaQuestions(level);
    }
  }

  getFallbackHangmanWords(level) {
    const fallbackWords = {
      1: ['GOD', 'ADAM', 'EVE', 'LOVE'],
      2: ['MOSES', 'EGYPT', 'FREEDOM', 'FAITH'],
      3: ['DAVID', 'GIANT', 'COURAGE', 'HOPE'],
      4: ['JESUS', 'CROSS', 'SACRIFICE', 'GRACE'],
      5: ['RISEN', 'VICTORY', 'ETERNAL', 'PEACE']
    };
    
    return fallbackWords[level] || ['GOD', 'LOVE', 'FAITH', 'HOPE'];
  }

  getFallbackTriviaQuestions(level) {
    const fallbackQuestions = {
      1: [
        { question: "Who created the world?", options: ["God", "Adam", "Eve", "Noah"], correct: 0 },
        { question: "What was the first man's name?", options: ["Jesus", "Adam", "Moses", "David"], correct: 1 }
      ],
      2: [
        { question: "Who led the Israelites out of Egypt?", options: ["David", "Moses", "Jesus", "Noah"], correct: 1 },
        { question: "What sea did God part?", options: ["Blue Sea", "Red Sea", "Green Sea", "Yellow Sea"], correct: 1 }
      ],
      3: [
        { question: "Who defeated Goliath?", options: ["Moses", "David", "Jesus", "Noah"], correct: 1 },
        { question: "What did David use to defeat Goliath?", options: ["Sword", "Stone", "Spear", "Bow"], correct: 1 }
      ],
      4: [
        { question: "Who was crucified?", options: ["Moses", "David", "Jesus", "Noah"], correct: 2 },
        { question: "Why did Jesus die on the cross?", options: ["For our sins", "By accident", "For fun", "By mistake"], correct: 0 }
      ],
      5: [
        { question: "Who rose from the dead?", options: ["Moses", "David", "Jesus", "Noah"], correct: 2 },
        { question: "What does Easter celebrate?", options: ["Birth", "Death", "Resurrection", "Wedding"], correct: 2 }
      ]
    };
    
    return fallbackQuestions[level] || [
      { question: "Who created the world?", options: ["God", "Adam", "Eve", "Noah"], correct: 0 },
      { question: "What is the most important thing?", options: ["Money", "Love", "Fame", "Power"], correct: 1 }
    ];
  }

  async getAllCustomContent() {
    await this.init();
    return await gameContentDB.getAllContent();
  }

  async clearAllCustomContent() {
    await this.init();
    return await gameContentDB.clearAllContent();
  }
}

// Export singleton instance
export const contentLoader = new ContentLoader();

// Age range selector component data
export const getAgeRangeFromUser = () => {
  // This could be enhanced to show a dialog or get from localStorage
  return localStorage.getItem('selectedAgeRange') || 'ages-4-6';
};

export const setAgeRangeForUser = (ageRange) => {
  localStorage.setItem('selectedAgeRange', ageRange);
};

// Re-export AGE_RANGES from indexedDB
export { AGE_RANGES };

