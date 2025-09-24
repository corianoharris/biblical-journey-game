// Character dialogue data
export const characterDialogues = {
  1: { // Adam
    name: "Adam",
    startMessages: [
      "Welcome, friend! I am Adam, the first man created by God's own hands.",
      "Let's see if you can match the wisdom God gave me in the Garden!",
      "Remember, knowledge comes with responsibility. Are you ready?"
    ],
    correctMessages: [
      "Well done! You're learning as I did when I first walked with God.",
      "Excellent! Your understanding grows like the trees in Eden.",
      "Impressive! You show the wisdom God intended for humanity."
    ],
    wrongMessages: [
      "Don't worry, even I made mistakes in the Garden. Keep trying!",
      "Learning takes time, just as it took me time to understand God's creation.",
      "Remember, every mistake is a chance to grow wiser!"
    ],
    loseMessages: [
      "You've done well, but I've won this race! Let's try again!",
      "Even in the Garden, I had to learn through experience. Don't give up!",
      "The journey is more important than the destination. Try again!"
    ]
  },
  2: { // Moses
    name: "Moses",
    startMessages: [
      "Greetings! I am Moses, chosen by God to lead His people to freedom.",
      "Let's see if you have the faith to follow me through this challenge!",
      "Remember, with God's help, even the impossible becomes possible."
    ],
    correctMessages: [
      "Excellent! Your faith is as strong as those who followed me from Egypt.",
      "Well done! You show the courage God looks for in His people.",
      "Outstanding! You have the heart of a true leader!"
    ],
    wrongMessages: [
      "Don't be discouraged! Even I doubted at first. Keep your faith strong!",
      "Remember, it took time for the Israelites to trust me too. Keep trying!",
      "Every step forward is progress. Don't give up on your journey!"
    ],
    loseMessages: [
      "I've reached the Promised Land first! But your journey isn't over!",
      "The Israelites wandered for 40 years before reaching their goal. Try again!",
      "Even the greatest journeys have setbacks. Keep moving forward!"
    ]
  },
  3: { // David
    name: "David",
    startMessages: [
      "Hello there! I am David, the shepherd boy who became a king.",
      "Let's see if you have the heart and courage that God saw in me!",
      "Remember, it's not about size or strength, but about having faith!"
    ],
    correctMessages: [
      "Magnificent! You show the same courage I had against Goliath!",
      "Excellent! Your faith is as strong as the stone I used to defeat the giant.",
      "Outstanding! You have the heart of a true champion!"
    ],
    wrongMessages: [
      "Don't worry! Even I was scared when I first faced Goliath. Keep trying!",
      "Remember, it's not about being perfect, but about trusting God. Try again!",
      "Every giant can be defeated with faith and determination!"
    ],
    loseMessages: [
      "I've won this battle! But remember, every champion faces defeats. Try again!",
      "Even kings lose battles sometimes. What matters is getting back up!",
      "The greatest victories come after the hardest struggles. Don't give up!"
    ]
  },
  4: { // Jesus
    name: "Jesus",
    startMessages: [
      "Peace be with you! I am Jesus, your Savior and friend.",
      "Let's walk this path together and see how much you've learned!",
      "Remember, I am always with you, even in the most challenging moments."
    ],
    correctMessages: [
      "Wonderful! You're growing in wisdom and understanding!",
      "Excellent! You show the love and faith that pleases my Father.",
      "Outstanding! You're becoming more like the person God created you to be!"
    ],
    wrongMessages: [
      "Don't be discouraged! Even my disciples made mistakes. Keep learning!",
      "Remember, I came to save, not to condemn. Try again with love in your heart!",
      "Every step you take brings you closer to me. Don't give up!"
    ],
    loseMessages: [
      "I've won this race, but remember, I won the greatest victory for you!",
      "Even in defeat, you're loved beyond measure. Let's try again together!",
      "My victory on the cross means your story is never over. Keep going!"
    ]
  },
  5: { // Jesus (Resurrection)
    name: "Jesus",
    startMessages: [
      "I am the Resurrection and the Life! Let's see how far you've come!",
      "Welcome! I've conquered death itself, and I'm here to help you succeed!",
      "Remember, with me, all things are possible. Let's finish this journey!"
    ],
    correctMessages: [
      "Triumphant! You're sharing in my victory over death and darkness!",
      "Magnificent! You show the same faith that brought me back to life!",
      "Victorious! You're living proof that love conquers all!"
    ],
    wrongMessages: [
      "Don't lose hope! Even my disciples doubted before they saw me risen!",
      "Remember, the greatest miracles happen after the darkest moments!",
      "Keep believing! Your faith will be rewarded, just as mine was!"
    ],
    loseMessages: [
      "I am the resurrection and the life! But your story isn't over yet.",
      "I've won the ultimate victory, but I want you to experience it too!",
      "Death could not hold me, and failure cannot hold you! Try again!"
    ]
  }
};

// Motivational progress messages
export const getMotivationalMessage = (level, position, characterName) => {
  const progressMessages = {
    1: { // Adam
      25: "I'm gaining ground! The wisdom of Eden guides my steps!",
      50: "Halfway there! The knowledge of good and evil serves me well!",
      75: "Almost at the finish! I can see the Tree of Life ahead!"
    },
    2: { // Moses
      25: "The Lord is with me! I part obstacles like the Red Sea!",
      50: "By God's power, I'm halfway to the Promised Land!",
      75: "The pillar of fire lights my way to victory!"
    },
    3: { // David
      25: "My sling is true! I advance like I did against Goliath!",
      50: "The Lord is my shepherd! He guides me to green pastures of victory!",
      75: "I can taste victory! Just like when I became king!"
    },
    4: { // Jesus (Crucifixion)
      25: "I carry this cross for love! Each step brings salvation closer!",
      50: "Halfway to Calvary! My sacrifice will not be in vain!",
      75: "It is almost finished! Love conquers all!"
    },
    5: { // Jesus (Resurrection)
      25: "Death has no power over me! I rise with each step!",
      50: "The tomb is behind me! Victory is ahead!",
      75: "I am the way, the truth, and the life! Victory is near!"
    }
  };

  const userMessages = {
    25: "Great job, Alex! You're a quarter of the way there! Keep going!",
    50: "Amazing, Alex! You're halfway to victory! Don't give up now!",
    75: "Incredible, Alex! You're so close to winning! Push through!"
  };

  const milestone = Math.floor(position / 25) * 25;
  if (milestone === 0 || milestone > 75) return null;

  return characterName === 'ALEX' 
    ? userMessages[milestone]
    : progressMessages[level]?.[milestone];
};
