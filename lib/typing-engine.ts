// Typing Engine - Core typing test logic

export interface TypingStats {
  wpm: number;
  accuracy: number;
  rawWpm: number;
  errorCount: number;
  keystrokes: number;
  correctKeystrokes: number;
  duration: number; // in seconds
  timeSpent: string; // formatted time
}

export interface CharacterAnalysis {
  character: string;
  isCorrect: boolean;
  mistypeCount?: number;
}

export class TypingEngine {
  private startTime: number = 0;
  private testText: string = '';
  private userInput: string = '';
  private keyPressTimings: number[] = [];

  constructor(testText: string) {
    this.testText = testText.trim();
  }

  /**
   * Start the typing test timer
   */
  public start(): void {
    this.startTime = Date.now();
    this.userInput = '';
    this.keyPressTimings = [];
  }

  /**
   * Record user input
   */
  public recordInput(input: string): void {
    this.userInput = input;
    this.keyPressTimings.push(Date.now());
  }

  /**
   * Calculate elapsed time in seconds
   */
  private getElapsedSeconds(): number {
    if (this.startTime === 0) return 0;
    return (Date.now() - this.startTime) / 1000;
  }

  /**
   * Calculate WPM (Words Per Minute)
   * Formula: (characters typed / 5) / minutes elapsed
   */
  public calculateWPM(): number {
    const elapsed = this.getElapsedSeconds();
    if (elapsed === 0) return 0;

    const minutes = elapsed / 60;
    const characters = this.userInput.length;
    const words = characters / 5; // Standard: 5 characters = 1 word
    const wpm = words / minutes;

    return Math.round(wpm * 100) / 100; // Round to 2 decimals
  }

  /**
   * Calculate raw WPM (without accuracy penalty)
   */
  public calculateRawWPM(): number {
    const elapsed = this.getElapsedSeconds();
    if (elapsed === 0) return 0;

    const minutes = elapsed / 60;
    const characters = this.userInput.length;
    const words = characters / 5;
    const rawWpm = words / minutes;

    return Math.round(rawWpm * 100) / 100;
  }

  /**
   * Calculate accuracy percentage
   * Formula: (correct characters / total characters) * 100
   */
  public calculateAccuracy(): number {
    if (this.userInput.length === 0) return 0;

    let correctChars = 0;
    const minLength = Math.min(this.userInput.length, this.testText.length);

    for (let i = 0; i < minLength; i++) {
      if (this.userInput[i] === this.testText[i]) {
        correctChars++;
      }
    }

    // Penalize for extra or missing characters
    const accuracy = (correctChars / this.testText.length) * 100;
    return Math.max(0, Math.min(100, Math.round(accuracy * 100) / 100));
  }

  /**
   * Count total errors
   */
  public countErrors(): number {
    let errors = 0;
    const maxLength = Math.max(this.userInput.length, this.testText.length);

    for (let i = 0; i < maxLength; i++) {
      const userChar = this.userInput[i] || '';
      const testChar = this.testText[i] || '';

      if (userChar !== testChar) {
        errors++;
      }
    }

    return errors;
  }

  /**
   * Get detailed mistake analysis
   */
  public analyzeMistakes(): Record<string, number> {
    const mistakes: Record<string, number> = {};
    const minLength = Math.min(this.userInput.length, this.testText.length);

    for (let i = 0; i < minLength; i++) {
      if (this.userInput[i] !== this.testText[i]) {
        const expected = this.testText[i];
        const typed = this.userInput[i];
        const key = `${expected} → ${typed}`;

        mistakes[key] = (mistakes[key] || 0) + 1;
      }
    }

    return mistakes;
  }

  /**
   * Get character-by-character analysis
   */
  public analyzeCharacters(): CharacterAnalysis[] {
    const analysis: CharacterAnalysis[] = [];
    const maxLength = Math.max(this.userInput.length, this.testText.length);

    for (let i = 0; i < maxLength; i++) {
      const testChar = this.testText[i];
      const userChar = this.userInput[i];

      if (i < this.testText.length) {
        analysis.push({
          character: testChar,
          isCorrect: userChar === testChar,
        });
      }
    }

    return analysis;
  }

  /**
   * Calculate average keystroke time (in ms)
   */
  public calculateAverageKeystrokeTime(): number {
    if (this.keyPressTimings.length <= 1) return 0;

    let totalTime = 0;
    for (let i = 1; i < this.keyPressTimings.length; i++) {
      totalTime += this.keyPressTimings[i] - this.keyPressTimings[i - 1];
    }

    return Math.round(totalTime / (this.keyPressTimings.length - 1));
  }

  /**
   * Get complete typing statistics
   */
  public getStats(): TypingStats {
    const elapsed = this.getElapsedSeconds();

    return {
      wpm: this.calculateWPM(),
      accuracy: this.calculateAccuracy(),
      rawWpm: this.calculateRawWPM(),
      errorCount: this.countErrors(),
      keystrokes: this.userInput.length,
      correctKeystrokes: this.countCorrectKeystrokes(),
      duration: Math.round(elapsed),
      timeSpent: this.formatTime(elapsed),
    };
  }

  /**
   * Count correct keystrokes
   */
  private countCorrectKeystrokes(): number {
    let correct = 0;
    const minLength = Math.min(this.userInput.length, this.testText.length);

    for (let i = 0; i < minLength; i++) {
      if (this.userInput[i] === this.testText[i]) {
        correct++;
      }
    }

    return correct;
  }

  /**
   * Format seconds to readable time string
   */
  private formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}m ${secs}s`;
  }

  /**
   * Check if test is complete (user typed the full test)
   */
  public isTestComplete(): boolean {
    return this.userInput.length >= this.testText.length &&
      this.userInput.substring(0, this.testText.length) === this.testText;
  }

  /**
   * Get progress percentage (0-100)
   */
  public getProgress(): number {
    if (this.testText.length === 0) return 0;
    return Math.min(100, (this.userInput.length / this.testText.length) * 100);
  }

  /**
   * Reset the engine
   */
  public reset(): void {
    this.startTime = 0;
    this.userInput = '';
    this.keyPressTimings = [];
  }

  /**
   * Get the test text
   */
  public getTestText(): string {
    return this.testText;
  }

  /**
   * Get current user input
   */
  public getUserInput(): string {
    return this.userInput;
  }

  /**
   * Calculate consistency score (0-100)
   * Lower keystroke time variance = higher consistency
   */
  public getConsistency(): number {
    if (this.keyPressTimings.length <= 1) return 100;

    const keystrokeTimes: number[] = [];
    for (let i = 1; i < this.keyPressTimings.length; i++) {
      keystrokeTimes.push(this.keyPressTimings[i] - this.keyPressTimings[i - 1]);
    }

    const average = keystrokeTimes.reduce((a, b) => a + b, 0) / keystrokeTimes.length;
    const variance = keystrokeTimes.reduce((sum, time) => sum + Math.pow(time - average, 2), 0) / keystrokeTimes.length;
    const stdDev = Math.sqrt(variance);

    // Convert to 0-100 scale (lower stdDev = higher consistency)
    const consistency = Math.max(0, 100 - (stdDev / average) * 50);
    return Math.round(consistency * 100) / 100;
  }
}

// Exported utility functions for quick calculations
export function calculateWPM(characters: number, seconds: number): number {
  if (seconds === 0) return 0;
  const minutes = seconds / 60;
  const words = characters / 5;
  return Math.round((words / minutes) * 100) / 100;
}

export function calculateAccuracy(
  correctKeystrokes: number,
  totalKeystrokes: number
): number {
  if (totalKeystrokes === 0) return 100;
  return Math.round((correctKeystrokes / totalKeystrokes) * 10000) / 100;
}

export function analyzeTypingErrors(
  originalText: string,
  typedText: string
): {
  errors: number;
  mistakeDetails: Record<string, number>;
  errorRate: number;
} {
  const mistakeDetails: Record<string, number> = {};
  let errors = 0;

  for (let i = 0; i < Math.max(originalText.length, typedText.length); i++) {
    const originalChar = originalText[i] || '';
    const typedChar = typedText[i] || '';

    if (originalChar !== typedChar) {
      errors++;
      const key = `${originalChar || '[missing]'}->${typedChar || '[extra]'}`;
      mistakeDetails[key] = (mistakeDetails[key] || 0) + 1;
    }
  }

  const errorRate =
    originalText.length > 0 ? (errors / originalText.length) * 100 : 0;

  return {
    errors,
    mistakeDetails,
    errorRate: Math.round(errorRate * 100) / 100,
  };
}

export function calculateNetWPM(wpm: number, accuracy: number): number {
  return Math.max(0, wpm - (wpm * (1 - accuracy / 100)));
}

export function generateRandomParagraph(): string {
  const paragraphs = [
    "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the English alphabet at least once. It is commonly used for testing typewriters and computer keyboards, displaying examples of fonts, and other applications involving text where the presence of every letter in the language is important.",
    "Technology has revolutionized the way we communicate and work. From smartphones to cloud computing, digital innovation continues to shape our daily lives. The internet connects billions of people worldwide, enabling instant communication and access to vast amounts of information at our fingertips.",
    "Learning to type efficiently is a valuable skill in today's digital world. Touch typing, where you type without looking at the keyboard, can significantly increase your productivity. Regular practice and proper technique can help you achieve faster speeds and fewer errors.",
    "The art of writing has evolved significantly over the centuries. From handwritten manuscripts to digital documents, the tools and mediums have changed, but the essence of expressing ideas through words remains constant. Good writing requires clarity, conciseness, and careful attention to detail.",
    "Nature provides us with endless inspiration and beauty. Mountains, forests, oceans, and skies showcase the incredible diversity of our planet. Spending time in nature not only refreshes our minds but also reminds us of the importance of environmental conservation.",
    "Music is a universal language that transcends cultural boundaries. From classical symphonies to modern pop hits, music has the power to evoke emotions and create memorable experiences. Learning an instrument can enhance cognitive abilities and provide a creative outlet.",
    "Artificial intelligence is transforming numerous industries and aspects of society. Machine learning algorithms can analyze vast datasets and make predictions with remarkable accuracy. As AI continues to advance, it raises important questions about ethics, privacy, and the future of work.",
    "Traveling opens our eyes to new cultures, cuisines, and perspectives. Exploring different parts of the world helps us understand the diversity of human experience. Whether it's a nearby city or a distant continent, every journey offers opportunities for personal growth and discovery.",
    "The importance of physical exercise cannot be overstated. Regular workouts improve cardiovascular health, build muscle strength, and boost mental well-being. Whether you prefer running, swimming, yoga, or team sports, finding an activity you enjoy makes fitness sustainable and enjoyable.",
    "Reading is one of the most rewarding hobbies anyone can develop. Books transport us to different worlds, introduce us to fascinating characters, and expand our knowledge on countless subjects. A good book can provide comfort, entertainment, education, and inspiration all in one experience.",
    "Financial literacy is an essential life skill that impacts our long-term success. Understanding budgeting, saving, investing, and debt management empowers individuals to make informed decisions about their money. Starting early with financial education can lead to greater wealth and security later in life.",
    "Climate change represents one of the greatest challenges facing humanity today. Rising temperatures, melting ice caps, and extreme weather events threaten ecosystems and human populations worldwide. Addressing this crisis requires global cooperation, sustainable practices, and commitment to environmental protection.",
    "The digital age has transformed how businesses operate and interact with customers. E-commerce, social media, and data analytics have created new opportunities and challenges. Companies that embrace digital transformation and adapt to changing consumer expectations are more likely to thrive in competitive markets.",
    "Education is the foundation of personal and societal development. Quality education empowers individuals to achieve their potential, pursue meaningful careers, and contribute to their communities. Accessible and equitable education systems are crucial for breaking cycles of poverty and creating opportunities for all.",
    "Mental health is just as important as physical health, yet it often receives less attention. Managing stress, practicing mindfulness, seeking support when needed, and maintaining healthy relationships are all vital for overall well-being. Normalizing conversations about mental health reduces stigma and encourages people to seek help."
  ];

  return paragraphs[Math.floor(Math.random() * paragraphs.length)];
}
