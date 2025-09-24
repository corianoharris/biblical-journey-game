// Biblical Journey Game Data
export const biblicalEvents = [
  {
    id: 1,
    title: "Creation of the World",
    description: "In the beginning, God created the heavens and the earth",
    hangmanWords: [
      { word: "CREATION", hint: "The act of bringing into existence" },
      { word: "GARDEN", hint: "Paradise where Adam and Eve lived" },
      { word: "ADAM", hint: "The first man" },
      { word: "EVE", hint: "The first woman" },
      { word: "TREE", hint: "Source of forbidden fruit" }
    ],
    triviaQuestions: [
      {
        question: "On which day did God rest?",
        options: ["6th day", "7th day", "8th day", "5th day"],
        correct: 1,
        explanation: "God rested on the seventh day after creating everything."
      },
      {
        question: "What did God create on the first day?",
        options: ["Animals", "Light", "Plants", "Humans"],
        correct: 1,
        explanation: "God said 'Let there be light' on the first day."
      },
      {
        question: "Where did God place Adam and Eve?",
        options: ["Mount Sinai", "Garden of Eden", "Jerusalem", "Bethlehem"],
        correct: 1,
        explanation: "God placed them in the Garden of Eden."
      }
    ]
  },
  {
    id: 2,
    title: "The Exodus from Egypt",
    description: "Moses leads the Israelites out of slavery in Egypt",
    hangmanWords: [
      { word: "MOSES", hint: "Leader who freed the Israelites" },
      { word: "PHARAOH", hint: "Egyptian ruler who enslaved the Israelites" },
      { word: "PLAGUES", hint: "Ten disasters that struck Egypt" },
      { word: "PASSOVER", hint: "Night when death passed over Hebrew homes" },
      { word: "REDSEACROSSING", hint: "Miraculous escape route through waters" }
    ],
    triviaQuestions: [
      {
        question: "How many plagues did God send to Egypt?",
        options: ["7", "10", "12", "8"],
        correct: 1,
        explanation: "God sent ten plagues to convince Pharaoh to let the Israelites go."
      },
      {
        question: "What did Moses use to part the Red Sea?",
        options: ["His hands", "A sword", "His staff", "A prayer"],
        correct: 2,
        explanation: "Moses stretched out his staff over the sea, and God parted the waters."
      },
      {
        question: "How long did the Israelites wander in the wilderness?",
        options: ["20 years", "30 years", "40 years", "50 years"],
        correct: 2,
        explanation: "The Israelites wandered in the wilderness for 40 years."
      }
    ]
  },
  {
    id: 3,
    title: "David vs. Goliath",
    description: "A young shepherd defeats a giant warrior with faith",
    hangmanWords: [
      { word: "DAVID", hint: "Young shepherd who became king" },
      { word: "GOLIATH", hint: "Philistine giant warrior" },
      { word: "SLINGSHOT", hint: "David's simple weapon" },
      { word: "PHILISTINES", hint: "Enemy army of the Israelites" },
      { word: "FAITHFULNESS", hint: "Quality that gave David courage" }
    ],
    triviaQuestions: [
      {
        question: "How tall was Goliath approximately?",
        options: ["8 feet", "9 feet", "10 feet", "7 feet"],
        correct: 1,
        explanation: "Goliath was about nine feet tall, a true giant."
      },
      {
        question: "How many stones did David take from the brook?",
        options: ["3", "5", "7", "1"],
        correct: 1,
        explanation: "David chose five smooth stones from the brook."
      },
      {
        question: "What was David's occupation before becoming king?",
        options: ["Soldier", "Shepherd", "Merchant", "Priest"],
        correct: 1,
        explanation: "David was a shepherd who tended his father's sheep."
      }
    ]
  },
  {
    id: 4,
    title: "The Crucifixion of Jesus",
    description: "Jesus sacrifices himself for humanity's salvation",
    hangmanWords: [
      { word: "CRUCIFIXION", hint: "Method of Jesus' sacrifice" },
      { word: "CALVARY", hint: "Hill where Jesus was crucified" },
      { word: "RESURRECTION", hint: "Jesus rising from the dead" },
      { word: "SALVATION", hint: "Deliverance from sin through Jesus" },
      { word: "FORGIVENESS", hint: "What Jesus offered from the cross" }
    ],
    triviaQuestions: [
      {
        question: "Who helped Jesus carry the cross?",
        options: ["Peter", "John", "Simon of Cyrene", "Matthew"],
        correct: 2,
        explanation: "Simon of Cyrene was compelled to help Jesus carry the cross."
      },
      {
        question: "What did the soldiers cast lots for?",
        options: ["Jesus' sandals", "Jesus' garments", "Jesus' cross", "Jesus' crown"],
        correct: 1,
        explanation: "The soldiers cast lots for Jesus' garments."
      },
      {
        question: "At what hour did darkness cover the land?",
        options: ["9th hour", "6th hour", "3rd hour", "12th hour"],
        correct: 1,
        explanation: "Darkness covered the land from the sixth hour until the ninth hour."
      }
    ]
  },
  {
    id: 5,
    title: "The Resurrection",
    description: "Jesus rises from the dead, conquering death forever",
    hangmanWords: [
      { word: "RESURRECTION", hint: "Jesus rising from death" },
      { word: "EMPTYTOMB", hint: "What the disciples found on Easter morning" },
      { word: "MARYMmagdalene", hint: "First person to see the risen Jesus" },
      { word: "ASCENSION", hint: "Jesus returning to heaven" },
      { word: "ETERNALLLIFE", hint: "Promise given through Jesus' victory" }
    ],
    triviaQuestions: [
      {
        question: "On which day of the week did Jesus rise from the dead?",
        options: ["Saturday", "Sunday", "Monday", "Friday"],
        correct: 1,
        explanation: "Jesus rose on Sunday, which is why Christians worship on Sunday."
      },
      {
        question: "Who was the first person to see the risen Jesus?",
        options: ["Peter", "John", "Mary Magdalene", "Thomas"],
        correct: 2,
        explanation: "Mary Magdalene was the first to see Jesus after his resurrection."
      },
      {
        question: "How many days after the resurrection did Jesus ascend to heaven?",
        options: ["30 days", "40 days", "50 days", "60 days"],
        correct: 1,
        explanation: "Jesus ascended to heaven 40 days after his resurrection."
      }
    ]
  }
];

// Difficulty settings for each level
export const difficultySettings = {
  hangman: {
    1: { maxWrongGuesses: 8, hintDelay: 1500 },
    2: { maxWrongGuesses: 7, hintDelay: 2000 },
    3: { maxWrongGuesses: 6, hintDelay: 2500 },
    4: { maxWrongGuesses: 5, hintDelay: 3000 },
    5: { maxWrongGuesses: 4, hintDelay: 3500 }
  },
  trivia: {
    1: { timeLimit: 30000, showHints: true },
    2: { timeLimit: 25000, showHints: true },
    3: { timeLimit: 20000, showHints: false },
    4: { timeLimit: 15000, showHints: false },
    5: { timeLimit: 12000, showHints: false }
  }
};
