export type Player = 'Gor' | 'Gayane';

export interface ScoreState {
  Gor: number;
  Gayane: number;
}

export interface GameScore {
  gameId: string;
  scores: ScoreState;
}

export interface VerbConjugation {
  verb: string;
  translation: string; // Armenian translation of the infinitive
  tense: 'perfecto' | 'imperfecto' | 'indefinido';
  person: string; // "я" (yo), "ты" (tú), "он/она" (él/ella), "мы" (nosotros), "вы" (vosotros), "они" (ellos/ellas)
  armenianPhrase: string; // e.g. "ես կերա" (Indefinido)
  spanishCorrect: string; // e.g. "comí"
  options: string[]; // 3-4 options for choice
}

export interface AudioQuestion {
  id: number;
  spanishSentence: string; // sentence in Spanish present tense to read aloud
  armenianTranslation: string; // translation for help
  question: string; // Russian question about the sentence, e.g. "Какое действие совершается?" or Armenian
  questionArm: string; // Armenian version of the question
  options: string[]; // multiple choices
  correctAnswer: string;
  explanation: string; // explanation of the verb/grammar
}
