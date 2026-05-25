import { VerbConjugation, AudioQuestion } from './types';

// Game 1: Past Duel - Armenian to Spanish tense multiple-choice
export const game1DuelQuestions: VerbConjugation[] = [
  {
    verb: "escribir",
    translation: "գրել",
    tense: "indefinido",
    person: "ես (yo)",
    armenianPhrase: "ես գրեցի (completed past - Indefinido)",
    spanishCorrect: "escribí",
    options: ["escribía", "escribí", "he escrito", "escribo"]
  },
  {
    verb: "escribir",
    translation: "գրել",
    tense: "imperfecto",
    person: "ես (yo)",
    armenianPhrase: "ես գրում էի (past description/continuous - Imperfecto)",
    spanishCorrect: "escribía",
    options: ["escribí", "escribía", "he escrito", "escribo"]
  },
  {
    verb: "escribir",
    translation: "գրել",
    tense: "perfecto",
    person: "ես (yo)",
    armenianPhrase: "ես գրել եմ (recent past - Perfecto)",
    spanishCorrect: "he escrito",
    options: ["he escrito", "escribí", "escribía", "escribas"]
  },
  {
    verb: "hablar",
    translation: "խոսել",
    tense: "indefinido",
    person: "դու (tú)",
    armenianPhrase: "դու խոսեցիր (Completed - Indefinido)",
    spanishCorrect: "hablaste",
    options: ["hablabas", "hablaste", "has hablado", "hables"]
  },
  {
    verb: "hablar",
    translation: "խոսել",
    tense: "imperfecto",
    person: "մենք (nosotros)",
    armenianPhrase: "մենք խոսում էինք (Routine - Imperfecto)",
    spanishCorrect: "hablábamos",
    options: ["hablamos", "hablábamos", "hemos hablado", "hablaron"]
  },
  {
    verb: "ir",
    translation: "գնալ",
    tense: "indefinido",
    person: "նրանք (ellos)",
    armenianPhrase: "նրանք գնացին (Completed - Indefinido)",
    spanishCorrect: "fueron",
    options: ["iban", "fueron", "han ido", "fuimos"]
  },
  {
    verb: "ir",
    translation: "գնալ",
    tense: "imperfecto",
    person: "դու (tú)",
    armenianPhrase: "դու գնում էիր (Routine - Imperfecto)",
    spanishCorrect: "ibas",
    options: ["fuiste", "ibas", "has ido", "ibas a"]
  },
  {
    verb: "comer",
    translation: "ուտել",
    tense: "perfecto",
    person: "նա (él/ella)",
    armenianPhrase: "նա կերել է (Recent - Perfecto)",
    spanishCorrect: "ha comido",
    options: ["comió", "comía", "ha comido", "he comido"]
  },
  {
    verb: "hacer",
    translation: "անել",
    tense: "indefinido",
    person: "ես (yo)",
    armenianPhrase: "ես արեցի (Completed - Indefinido)",
    spanishCorrect: "hice",
    options: ["hacía", "he hecho", "hice", "hizo"]
  },
  {
    verb: "hacer",
    translation: "անել",
    tense: "imperfecto",
    person: "դուք (vosotros)",
    armenianPhrase: "դուք անում էիք (Routine - Imperfecto)",
    spanishCorrect: "hacíais",
    options: ["hicisteis", "hacíais", "habéis hecho", "hacen"]
  }
];

// Game 2: Tense Detective - Time trigger marker items
export interface DetectiveItem {
  id: number;
  markerArm: string; // Armenian word/marker
  markerEsp: string; // Spanish word/marker
  correctTense: 'perfecto' | 'imperfecto' | 'indefinido';
  reasonArm: string; // Explanation in Armenian
  reasonRus: string; // Explanation in Russian
}

export const game2DetectiveItems: DetectiveItem[] = [
  {
    id: 1,
    markerArm: "Երեկ",
    markerEsp: "ayer",
    correctTense: "indefinido",
    reasonArm: "Ավարտված կոնկրետ ժամանակահատված անցյալում",
    reasonRus: "Завершенный конкретный момент в прошлом"
  },
  {
    id: 2,
    markerArm: "Այսօր",
    markerEsp: "hoy",
    correctTense: "perfecto",
    reasonArm: "Ժամանակային շրջան, որը դեռ չի ավարտվել (ներկայի հետ կապ)",
    reasonRus: "Период времени, который еще не закончился (связь с настоящим)"
  },
  {
    id: 3,
    markerArm: "Միշտ / Հաճախ",
    markerEsp: "siempre / a menudo",
    correctTense: "imperfecto",
    reasonArm: "Կրկնվող, սովորական գործողություն անցյալում (նկարագրություն)",
    reasonRus: "Повторяющееся, привычное действие в прошлом"
  },
  {
    id: 4,
    markerArm: "Անցյալ շաբաթ",
    markerEsp: "la semana pasada",
    correctTense: "indefinido",
    reasonArm: "Լիովին ավարտված անցյալ շրջան",
    reasonRus: "Полностью завершенный прошлый отрезок времени"
  },
  {
    id: 5,
    markerArm: "Մինչդեռ / Այդ ընթացքում",
    markerEsp: "mientras",
    correctTense: "imperfecto",
    reasonArm: "Անցյալում զուգահեռ ընթացող երկար գործողությունների համար",
    reasonRus: "Для параллельных длительных процессов в прошлом"
  },
  {
    id: 6,
    markerArm: "Այս առավոտ",
    markerEsp: "esta mañana",
    correctTense: "perfecto",
    reasonArm: "Այսօրվա մի մասը, ուստի կապված է ներկայի հետ",
    reasonRus: "Часть сегодняшнего дня, связана с настоящим моментом"
  },
  {
    id: 7,
    markerArm: "Երկու տարի առաջ",
    markerEsp: "hace dos años",
    correctTense: "indefinido",
    reasonArm: "Հեռավոր անցյալի կոնկրետ կետ",
    reasonRus: "Конкретная точка в законченном прошлом"
  },
  {
    id: 8,
    markerArm: "Ամեն երկուշաբթի",
    markerEsp: "todos los lunes",
    correctTense: "imperfecto",
    reasonArm: "Անցյալի կանոնավոր սովորություն",
    reasonRus: "Регулярная привычка в прошлом"
  },
  {
    id: 9,
    markerArm: "Երբևէ",
    markerEsp: "alguna vez",
    correctTense: "perfecto",
    reasonArm: "Կյանքի փորձի հարցում (անորոշ ժամանակ ներկայի հետ)",
    reasonRus: "Вопрос о жизненном опыте (время связано с настоящим)"
  }
];

// Game 3: Verb Builder - Spell spelling targets
export interface VerbBuilderItem {
  id: number;
  verb: string;
  tense: 'perfecto' | 'imperfecto' | 'indefinido';
  personArm: string; // Armenian pronoun
  meaningArm: string; // Armenian meaning
  correctWord: string; // The target word to spell
}

export const game3BuilderItems: VerbBuilderItem[] = [
  {
    id: 1,
    verb: "ser",
    tense: "indefinido",
    personArm: "Նա (él/ella)",
    meaningArm: "նա եղավ / էր (եղել է պատմականորեն)",
    correctWord: "fue"
  },
  {
    id: 2,
    verb: "tener",
    tense: "indefinido",
    personArm: "Ես (yo)",
    meaningArm: "ես ունեցա",
    correctWord: "tuve"
  },
  {
    id: 3,
    verb: "hacer",
    tense: "indefinido",
    personArm: "Դու (tú)",
    meaningArm: "դու արեցիր",
    correctWord: "hiciste"
  },
  {
    id: 4,
    verb: "decir",
    tense: "perfecto",
    personArm: "Նրանք (ellos)",
    meaningArm: "նրանք ասել են",
    correctWord: "han dicho" // spaced letters handled as normal tokens
  },
  {
    id: 5,
    verb: "ir",
    tense: "imperfecto",
    personArm: "Մենք (nosotros)",
    meaningArm: "մենք գնում էինք",
    correctWord: "íbamos"
  },
  {
    id: 6,
    verb: "querer",
    tense: "indefinido",
    personArm: "Ես (yo)",
    meaningArm: "ես ուզեցի",
    correctWord: "quise"
  },
  {
    id: 7,
    verb: "ver",
    tense: "imperfecto",
    personArm: "Դուք (vosotros)",
    meaningArm: "դուք տեսնում էիք",
    correctWord: "veíais"
  }
];

// Game 4: Context Match - Complete or understand pairs
export interface ContextItem {
  id: number;
  sentenceArm: string; // Armenian compound/context sentence
  sentenceEspPlaceholder: string; // Spanish with blanks
  verb1: string;
  verb2: string | null;
  tense1: string;
  tense2: string | null;
  correctAnswer: string; // combo option
  options: string[]; // options
  explanationArm: string; // Armenian explanation
  explanationRus: string; // Russian explanation
}

export const game4ContextItems: ContextItem[] = [
  {
    id: 1,
    sentenceArm: "Երբ ես տուն մտա (ավարտված), նա հեռուստացույց էր դիտում (ընթացք):",
    sentenceEspPlaceholder: "Cuando yo ___ a casa, él ___ la televisión.",
    verb1: "entrar",
    verb2: "ver",
    tense1: "indefinido",
    tense2: "imperfecto",
    correctAnswer: "entré / veía",
    options: ["entré / veía", "entraba / vio", "he entrado / ve", "entré / vio"],
    explanationArm: "Միանվագ գործողությունը (entré) կտրում է անցյալում ընթացող գործողությունը (veía):",
    explanationRus: "Точечное действие (entré) прерывает длительный процесс в прошлом (veía)."
  },
  {
    id: 2,
    sentenceArm: "Երբ ես երեխա էի, մենք ամեն ամառ գնում էինք գյուղ:",
    sentenceEspPlaceholder: "Cuando ___ niño, nosotros ___ al pueblo cada verano.",
    verb1: "ser",
    verb2: "ir",
    tense1: "imperfecto",
    tense2: "imperfecto",
    correctAnswer: "era / íbamos",
    options: ["fui / fuimos", "era / íbamos", "era / fuimos", "fui / íbamos"],
    explanationArm: "Երկու գործողություններն էլ նկարագրում են անցյալի սովորություն և վիճակ (Imperfecto):",
    explanationRus: "Оба действия описывают состояние и привычку в прошлом (Imperfecto)."
  },
  {
    id: 3,
    sentenceArm: "Այսօր առավոտյան ես սուրճ եմ խմել, իսկ հետո գնացել եմ աշխատանքի (ամբողջը այսօր կատարված):",
    sentenceEspPlaceholder: "Esta mañana yo ___ un café y luego ___ al trabajo.",
    verb1: "tomar",
    verb2: "ir",
    tense1: "perfecto",
    tense2: "perfecto",
    correctAnswer: "he tomado / he ido",
    options: ["tomé / fui", "tomaba / iba", "he tomado / he ido", "he tomado / fui"],
    explanationArm: "Այսօրվա գործողությունները օգտագործում են Pretérito Perfecto-ն:",
    explanationRus: "Действия сегодняшнего дня выражаются через Pretérito Perfecto."
  },
  {
    id: 4,
    sentenceArm: "Հանկարծ քամի փչեց և ես փակեցի լուսամուտը (հաջորդական արագ գործողություններ):",
    sentenceEspPlaceholder: "De repente ___ el viento y ___ la ventana.",
    verb1: "soplar",
    verb2: "cerrar",
    tense1: "indefinido",
    tense2: "indefinido",
    correctAnswer: "sopló / cerré",
    options: ["soplaba / cerraba", "sopló / cerré", "ha soplado / cerré", "sopló / cerraba"],
    explanationArm: "Հաջորդական, ավարտված անցյալ գործողությունները արտահայտվում են Indefinido-ով:",
    explanationRus: "Последовательные завершенные действия передаются через Indefinido."
  }
];

// Game 5: Speed Conjugator targets (Match Armenian past context to Spanish conjugation)
export interface SpeedMatchItem {
  id: number;
  armContext: string;
  espVerb: string;
  correctEsp: string;
  tenseLabel: string;
}

export const game5SpeedItems: SpeedMatchItem[] = [
  { id: 1, armContext: "ես խոսեցի (կատարյալ)", espVerb: "hablar (yo)", correctEsp: "hablé", tenseLabel: "Indefinido" },
  { id: 2, armContext: "նա խոսում էր (երկար)", espVerb: "hablar (él)", correctEsp: "hablaba", tenseLabel: "Imperfecto" },
  { id: 3, armContext: "մենք խոսել ենք (վերջերս)", espVerb: "hablar (nosotros)", correctEsp: "hemos hablado", tenseLabel: "Perfecto" },
  { id: 4, armContext: "դու գրեցիր (կատարյալ)", espVerb: "escribir (tú)", correctEsp: "escribiste", tenseLabel: "Indefinido" },
  { id: 5, armContext: "նրանք ապրում էին (նկարագրություն)", espVerb: "vivir (ellos)", correctEsp: "vivían", tenseLabel: "Imperfecto" },
  { id: 6, armContext: "ես կերել եմ (վերջերս)", espVerb: "comer (yo)", correctEsp: "he comido", tenseLabel: "Perfecto" },
  { id: 7, armContext: "դուք արեցիք (կատարյալ)", espVerb: "hacer (vosotros)", correctEsp: "hicisteis", tenseLabel: "Indefinido" },
  { id: 8, armContext: "նրանք գնում էին (սովորություն)", espVerb: "ir (ellos)", correctEsp: "iban", tenseLabel: "Imperfecto" },
  { id: 9, armContext: "ես եղել եմ (կյանքի փորձ)", espVerb: "ser (yo)", correctEsp: "he sido", tenseLabel: "Perfecto" },
  { id: 10, armContext: "նա ունեցավ (կատարյալ)", espVerb: "tener (él)", correctEsp: "tuvo", tenseLabel: "Indefinido" }
];

// Game 6: Error Catcher - find erroneous sentences and select correct correction
export interface ErrorSentence {
  id: number;
  incorrectSpanish: string;
  correctSpanish: string;
  armenianMeaning: string;
  explanationArm: string;
  explanationRus: string;
  options: string[]; // Options of corrections
}

export const game6ErrorSentences: ErrorSentence[] = [
  {
    id: 1,
    incorrectSpanish: "Ayer yo he comido una pizza muy rica.",
    correctSpanish: "Ayer yo comí una pizza muy rica.",
    armenianMeaning: "Երեկ ես համեղ պիցցա կերա:",
    explanationArm: "«Ayer» (երեկ) բառը պահանջում է Pretérito Indefinido (comí), ոչ թե Perfecto (he comido):",
    explanationRus: "Слово «Ayer» (вчера) указывает на завершенное время и требует Indefinido."
    ,options: [
      "Ayer yo comí una pizza muy rica.",
      "Ayer yo comía una pizza muy rica.",
      "Ayer yo comería una pizza muy rica."
    ]
  },
  {
    id: 2,
    incorrectSpanish: "Carmen esta semana fue a visitar a sus abuelos.",
    correctSpanish: "Carmen esta semana ha ido a visitar a sus abuelos.",
    armenianMeaning: "Կարմենն այս շաբաթ գնացել է իր տատիկ-պապիկին տեսակցության:",
    explanationArm: "«Esta semana»-ն դեռ չավարտված ժամանակ է, պետք է օգտագործել Pretérito Perfecto (ha ido):",
    explanationRus: "«Esta semana» — незавершенный период, используем Pretérito Perfecto."
    ,options: [
      "Carmen esta semana iba a visitar a sus abuelos.",
      "Carmen esta semana ha ido a visitar a sus abuelos.",
      "Carmen esta semana visitó a sus abuelos."
    ]
  },
  {
    id: 3,
    incorrectSpanish: "Cuando nosotros éramos niños, fuimos a la escuela a pie todos los días.",
    correctSpanish: "Cuando nosotros éramos niños, íbamos a la escuela a pie todos los días.",
    armenianMeaning: "Երբ մենք երեխա էինք, ամեն օր ոտքով էինք գնում դպրոց (կանոնավոր սովորություն):",
    explanationArm: "Անցյալում պարբերաբար կրկնվող գործողությունները պահանջում են Imperfecto (íbamos), ոչ թե Indefinido (fuimos):",
    explanationRus: "Регулярная привычка в детстве требует Imperfecto, а не Indefinido."
    ,options: [
      "Cuando nosotros éramos niños, íbamos a la escuela a pie todos los días.",
      "Cuando nosotros éramos niños, hemos ido a la escuela a pie todos los días.",
      "Cuando nosotros fuimos niños, íbamos a la escuela a pie todos los días."
    ]
  },
  {
    id: 4,
    incorrectSpanish: "Él ha nacido en el año 1995.",
    correctSpanish: "Él nació en el año 1995.",
    armenianMeaning: "Նա ծնվել է 1995 թվականին:",
    explanationArm: "Ծնվելը կոնկրետ պատմական տարում միանվագ ավարտված գործողություն է (nació):",
    explanationRus: "Рождение в конкретном году — завершенное историческое действие (nació)."
    ,options: [
      "Él nacería en el año 1995.",
      "Él nacía en el año 1995.",
      "Él nació en el año 1995."
    ]
  }
];

// Audio Present Tense Quiz: 10 beautiful sentences
export const audioQuizQuestions: AudioQuestion[] = [
  {
    id: 1,
    spanishSentence: "Hola Gor y Gayane, ¿cómo están hoy?",
    armenianTranslation: "Ողջույն Գոռ և Գայանե, ինչպե՞ս եք այսօր:",
    question: "Ո՞ւմ է ուղղված այս ողջույնը:",
    questionArm: "Ո՞ւմ է ուղղված այս ողջույնը:",
    options: ["Միայն Գոռին", "Միայն Գայանեին", "Գոռին և Գայանեին միասին", "Անծանոթ անցորդի"],
    correctAnswer: "Գոռին և Գայանեին միասին",
    explanation: "«Están» բայաձևն օգտագործվում է երկու կամ ավելի անձանց դիմելու համար, այսինքն՝ Գոռին և Գայանեին միասին:"
  },
  {
    id: 2,
    spanishSentence: "Nosotros aprendemos español con mucha alegría y pasión.",
    armenianTranslation: "Մենք մեծ ուրախությամբ և կրքով սովորում ենք իսպաներեն:",
    question: "Ի՞նչ գործողություն է նկարագրվում 'aprendemos' բայով:",
    questionArm: "Ի՞նչ գործողություն է նկարագրվում 'aprendemos' բայով:",
    options: ["Մենք սովորում ենք (իսպաներեն)", "Մենք երգում ենք", "Մենք նամակ ենք գրում", "Մենք ճանապարհորդում ենք"],
    correctAnswer: "Մենք սովորում ենք (իսպաներեն)",
    explanation: "«Aprendemos» բայը գալիս է «aprender» (սովորել) բայից՝ հոգնակի առաջին դեմքով (nosotros):"
  },
  {
    id: 3,
    spanishSentence: "Mi hermano vive en Barcelona y trabaja en una cafetería.",
    armenianTranslation: "Եղբայրս ապրում է Բարսելոնայում և աշխատում է սրճարանում:",
    question: "Որտե՞ղ է աշխատում եղբայրը:",
    questionArm: "Որտե՞ղ է աշխատում եղբայրը:",
    options: ["Դպրոցում", "Բանկում", "Գրադարանում", "Սրճարանում (cafetería)"],
    correctAnswer: "Սրճարանում (cafetería)",
    explanation: "«Trabaja en una cafetería» նշանակում է «աշխատում է սրճարանում» («trabajar» - աշխատել)։"
  },
  {
    id: 4,
    spanishSentence: "Todos los días tomo un café caliente por la mañana.",
    armenianTranslation: "Ամեն օր ես առավոտյան տաք սուրճ եմ խմում:",
    question: "Օրվա ո՞ր ժամին են սուրճ խմում նախադասության մեջ:",
    questionArm: "Օրվա ո՞ր ժամին են սուրճ խմում նախադասության մեջ:",
    options: ["Երեկոյան (por la tarde)", "Գիշերը", "Առավոտյան (por la mañana)", "Կեսօրին"],
    correctAnswer: "Առավոտյան (por la mañana)",
    explanation: "«Por la mañana» նշանակում է «առավոտյան»։ «Tomo» bայաձևը «tomar» (խմել/վերցնել) բայի եզակի առաջին դեմքն է (yo)։"
  },
  {
    id: 5,
    spanishSentence: "Vosotros habláis un español casi perfecto.",
    armenianTranslation: "Դուք խոսում եք գրեթե կատարյալ իսպաներեն:",
    question: "Ո՞ւմ են դիմում և ինչի՞ մասին են խոսում:",
    questionArm: "Ո՞ւմ են դիմում և ինչի՞ մասին են խոսում:",
    options: [
      "Ձեզ (vosotros)՝ հիանալի իսպաներենի մասին",
      "Նրան՝ ֆուտբոլի մասին",
      "Ծնողներին՝ եղանակի մասին",
      "Երեխաներին՝ մուլտֆիլմերի մասին"
    ],
    correctAnswer: "Ձեզ (vosotros)՝ հիանալի իսպաներենի մասին",
    explanation: "«Vosotros habláis»-ը երկրորդ դեմքի հոգնակի ձևն է, որտեղ գովաբանվում է ձեր իսպաներեն խոսելու մակարդակը։"
  },
  {
    id: 6,
    spanishSentence: "Los estudiantes leen un libro interesante en la clase de español.",
    armenianTranslation: "Ուսանողները հետաքրքիր գիրք են կարդում իսպաներենի դասին:",
    question: "Ի՞նչ են անում ուսանողները:",
    questionArm: "Ի՞նչ են անում ուսանողները:",
    options: ["Երաժշտություն են լսում", "Կարդում են հետաքրքիր գիրք (leen un libro)", "Նկարում են", "Քնած են դասին"],
    correctAnswer: "Կարդում են հետաքրքիր գիրք (leen un libro)",
    explanation: "«Leen»-ը «leer» (կարդալ) բայի հոգնակի երրորդ դեմքի (ellos) սահմանական կատարյալ ներկա ձևն է։"
  },
  {
    id: 7,
    spanishSentence: "Ella prefiere comer paella los domingos con su familia.",
    armenianTranslation: "Նա նախընտրում է կիրակի օրերին պաելյա ուտել իր ընտանիքի հետ:",
    question: "Ի՞նչ է նախընտրում ուտել աղջիկը կիրակի օրերին:",
    questionArm: "Ի՞նչ է նախընտրում ուտել աղջիկը կիրակի օրերին:",
    options: ["Պաելյա (paella)", "Պիցցա", "Ապուր", "Մրգեր"],
    correctAnswer: "Պաելյա (paella)",
    explanation: "«Prefiere comer paella» նշանակում է «նախընտրում է ուտել պաելյա» («preferir» - նախընտրել)։"
  },
  {
    id: 8,
    spanishSentence: "Yo quiero viajar a Madrid este verano con mis mejores amigos.",
    armenianTranslation: "Ես ուզում եմ այս ամառ ճանապարհորդել Մադրիդ իմ լավագույն ընկերների հետ:",
    question: "Ո՞ւր և ե՞րբ է ուզում մեկնել խոսողը:",
    questionArm: "Ո՞ւր և ե՞րբ է ուզում մեկնել խոսողը:",
    options: ["Փարիզ՝ ձմռանը", "Մադրիդ՝ այս ամառ (este verano)", "Բարսելոնա՝ գարնանը", "Երևան՝ աշնանը"],
    correctAnswer: "Մադրիդ՝ այս ամառ (este verano)",
    explanation: "«Viajar a Madrid este verano»-ն թարգմանվում է որպես «ճանապարհորդել Մադրիդ այս ամառ»։"
  },
  {
    id: 9,
    spanishSentence: "Nosotros escribimos muchos correos electrónicos a nuestros amigos de Armenia.",
    armenianTranslation: "Մենք շատ էլեկտրոնային նամակներ ենք գրում Հայաստանի մեր ընկերներին:",
    question: "Կապի ո՞ր միջոցն է հիշատակվում:",
    questionArm: "Կապի ո՞ր միջոցն է հիշատակվում:",
    options: ["Էլեկտրոնային նամակներ (correos electrónicos)", "Հեռախոսազանգեր", "Բացիկներ փոստով", "Հաղորդագրություններ Տելեգրամով"],
    correctAnswer: "Էլեկտրոնային նամակներ (correos electrónicos)",
    explanation: "«Correos electrónicos» նշանակում է էլեկտրոնային նամակներ (e-mails)։"
  },
  {
    id: 10,
    spanishSentence: "Tú juegas al tenis muy bien en el club de deportes.",
    armenianTranslation: "Դու շատ լավ թենիս ես խաղում սպորտային ակումբում:",
    question: "Ի՞նչ խաղ է խաղում զրուցակիցը:",
    questionArm: "Ի՞նչ խաղ է խաղում զրուցակիցը:",
    options: ["Ֆուտբոլ", "Շախմատ", "Թենիս (juegas al tenis)", "Բասկետբոլ"],
    correctAnswer: "Թենիս (juegas al tenis)",
    explanation: "«Juegas al tenis»-ը գալիս է անկանոն «jugar» (խաղալ) բայից՝ երկրորդ դեմքով, և նշանակում է «խաղում ես թենիս»։"
  }
];
