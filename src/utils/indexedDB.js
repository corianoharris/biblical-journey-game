// IndexedDB utility for storing custom game content
const DB_NAME = 'BiblicalJourneyDB';
const DB_VERSION = 1;

const STORES = {
  HANGMAN_WORDS: 'hangmanWords',
  TRIVIA_QUESTIONS: 'triviaQuestions',
  AGE_RANGES: 'ageRanges'
};

class GameContentDB {
  constructor() {
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // Create hangman words store
        if (!db.objectStoreNames.contains(STORES.HANGMAN_WORDS)) {
          const hangmanStore = db.createObjectStore(STORES.HANGMAN_WORDS, { keyPath: 'id', autoIncrement: true });
          hangmanStore.createIndex('level', 'level', { unique: false });
          hangmanStore.createIndex('ageRange', 'ageRange', { unique: false });
        }

        // Create trivia questions store
        if (!db.objectStoreNames.contains(STORES.TRIVIA_QUESTIONS)) {
          const triviaStore = db.createObjectStore(STORES.TRIVIA_QUESTIONS, { keyPath: 'id', autoIncrement: true });
          triviaStore.createIndex('level', 'level', { unique: false });
          triviaStore.createIndex('ageRange', 'ageRange', { unique: false });
        }

        // Create age ranges store
        if (!db.objectStoreNames.contains(STORES.AGE_RANGES)) {
          const ageStore = db.createObjectStore(STORES.AGE_RANGES, { keyPath: 'id' });
        }
      };
    });
  }

  async saveHangmanWords(words) {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.HANGMAN_WORDS], 'readwrite');
    const store = transaction.objectStore(STORES.HANGMAN_WORDS);
    
    // Clear existing words for this level and age range
    await this.deleteHangmanWords(words[0]?.level, words[0]?.ageRange);
    
    // Add new words
    const promises = words.map(word => store.add(word));
    return Promise.all(promises);
  }

  async getHangmanWords(level, ageRange) {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.HANGMAN_WORDS], 'readonly');
    const store = transaction.objectStore(STORES.HANGMAN_WORDS);
    const index = store.index('level');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll();
      request.onsuccess = () => {
        const words = request.result.filter(word => 
          word.level === level && word.ageRange === ageRange
        );
        resolve(words);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async deleteHangmanWords(level, ageRange) {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.HANGMAN_WORDS], 'readwrite');
    const store = transaction.objectStore(STORES.HANGMAN_WORDS);
    
    const words = await this.getHangmanWords(level, ageRange);
    words.forEach(word => store.delete(word.id));
  }

  async saveTriviaQuestions(questions) {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.TRIVIA_QUESTIONS], 'readwrite');
    const store = transaction.objectStore(STORES.TRIVIA_QUESTIONS);
    
    // Clear existing questions for this level and age range
    await this.deleteTriviaQuestions(questions[0]?.level, questions[0]?.ageRange);
    
    // Add new questions
    const promises = questions.map(question => store.add(question));
    return Promise.all(promises);
  }

  async getTriviaQuestions(level, ageRange) {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.TRIVIA_QUESTIONS], 'readonly');
    const store = transaction.objectStore(STORES.TRIVIA_QUESTIONS);
    const index = store.index('level');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll();
      request.onsuccess = () => {
        const questions = request.result.filter(question => 
          question.level === level && question.ageRange === ageRange
        );
        resolve(questions);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async deleteTriviaQuestions(level, ageRange) {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.TRIVIA_QUESTIONS], 'readwrite');
    const store = transaction.objectStore(STORES.TRIVIA_QUESTIONS);
    
    const questions = await this.getTriviaQuestions(level, ageRange);
    questions.forEach(question => store.delete(question.id));
  }

  async getAllContent() {
    if (!this.db) await this.init();
    const hangmanWords = await this.getAllHangmanWords();
    const triviaQuestions = await this.getAllTriviaQuestions();
    
    return {
      hangmanWords,
      triviaQuestions
    };
  }

  async getAllHangmanWords() {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.HANGMAN_WORDS], 'readonly');
    const store = transaction.objectStore(STORES.HANGMAN_WORDS);
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getAllTriviaQuestions() {
    if (!this.db) await this.init();
    const transaction = this.db.transaction([STORES.TRIVIA_QUESTIONS], 'readonly');
    const store = transaction.objectStore(STORES.TRIVIA_QUESTIONS);
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async clearAllContent() {
    if (!this.db) await this.init();
    const hangmanTransaction = this.db.transaction([STORES.HANGMAN_WORDS], 'readwrite');
    const triviaTransaction = this.db.transaction([STORES.TRIVIA_QUESTIONS], 'readwrite');
    
    hangmanTransaction.objectStore(STORES.HANGMAN_WORDS).clear();
    triviaTransaction.objectStore(STORES.TRIVIA_QUESTIONS).clear();
  }
}

// Export singleton instance
export const gameContentDB = new GameContentDB();

// Age range definitions
export const AGE_RANGES = [
  { id: 'ages-4-6', label: 'Ages 4-6 (Pre-K)', minAge: 4, maxAge: 6 },
  { id: 'ages-7-9', label: 'Ages 7-9 (Early Elementary)', minAge: 7, maxAge: 9 },
  { id: 'ages-10-12', label: 'Ages 10-12 (Late Elementary)', minAge: 10, maxAge: 12 },
  { id: 'ages-13-15', label: 'Ages 13-15 (Middle School)', minAge: 13, maxAge: 15 },
  { id: 'ages-16-18', label: 'Ages 16-18 (High School)', minAge: 16, maxAge: 18 }
];

// Default content by age range
export const DEFAULT_CONTENT = {
  'ages-4-6': {
    hangmanWords: {
      1: ['GOD', 'ADAM', 'EVE', 'TREE', 'GARDEN', 'LIGHT', 'DARK', 'SKY', 'LAND', 'SEA', 'ANIMALS', 'BIRDS', 'FISH', 'PLANTS', 'FRUIT', 'SEED', 'FLOWER', 'GRASS', 'MOUNTAIN', 'RIVER', 'SUN', 'MOON', 'STARS', 'DAY', 'NIGHT', 'GOOD'],
      2: ['MOSES', 'PHARAOH', 'EGYPT', 'RED SEA', 'WATER', 'BABY', 'BASKET', 'RIVER', 'PRINCESS', 'SHEPHERD', 'BUSH', 'FIRE', 'STAFF', 'SNAKE', 'PLAGUES', 'BLOOD', 'FROGS', 'LICE', 'FLIES', 'CATTLE', 'BOILS', 'HAIL', 'LOCUSTS', 'DARKNESS', 'FIRSTBORN', 'PASSOVER', 'LAMB', 'DOORPOST', 'EXODUS', 'WILDERNESS'],
      3: ['DAVID', 'GIANT', 'STONE', 'SLING', 'BATTLE', 'SHEPHERD', 'BOY', 'KING', 'SAUL', 'GOLIATH', 'PHILISTINE', 'HARP', 'PSALMS', 'BETHLEHEM', 'JESSE', 'BROTHERS', 'FIELD', 'SHEEP', 'LION', 'BEAR', 'ARMY', 'SWORD', 'ARMOR', 'HELMET', 'SPEAR', 'SHIELD', 'VICTORY', 'HONOR', 'FAITH', 'COURAGE'],
      4: ['JESUS', 'CROSS', 'LOVE', 'HEAVEN', 'PEACE', 'BABY', 'MARY', 'JOSEPH', 'BETHLEHEM', 'MANGER', 'SHEPHERDS', 'WISE MEN', 'STAR', 'GOLD', 'FRANKINCENSE', 'MYRRH', 'NAZARETH', 'CARPENTER', 'DISCIPLES', 'PETER', 'JOHN', 'ANDREW', 'MATTHEW', 'SIMON', 'THOMAS', 'PHILIP', 'BARTHOLOMEW', 'JAMES', 'JUDE', 'CALVARY'],
      5: ['RISEN', 'TOMB', 'MARY', 'ANGEL', 'VICTORY', 'EASTER', 'MORNING', 'STONE', 'ROLLED', 'GRAVE', 'CLOTHES', 'DISCIPLES', 'PETER', 'JOHN', 'THOMAS', 'DOUBT', 'FAITH', 'WOUNDS', 'HANDS', 'FEET', 'SIDE', 'BREAKFAST', 'FISH', 'BREAD', 'ASCENSION', 'CLOUD', 'HEAVEN', 'PROMISE', 'RETURN', 'HOPE']
    },
    triviaQuestions: {
      1: [
        { question: "Who created the world?", options: ["God", "Adam", "Eve", "Noah"], correct: 0, explanation: "God created the heavens and the earth in the beginning." },
        { question: "What was the first man's name?", options: ["Jesus", "Adam", "Moses", "David"], correct: 1, explanation: "Adam was the first man created by God in the Garden of Eden." },
        { question: "Where did Adam and Eve live?", options: ["Egypt", "Garden of Eden", "Heaven", "Desert"], correct: 1, explanation: "Adam and Eve lived in the beautiful Garden of Eden." },
        { question: "What did God create on the first day?", options: ["Land", "Light", "Animals", "Water"], correct: 1, explanation: "God said 'Let there be light' on the first day of creation." },
        { question: "What did God create on the second day?", options: ["Sun", "Sky", "Moon", "Stars"], correct: 1, explanation: "God created the sky to separate the waters above from the waters below." },
        { question: "What did God create on the third day?", options: ["Animals", "Land and plants", "Fish", "Birds"], correct: 1, explanation: "God created dry land and all the plants and trees on the third day." },
        { question: "What did God create on the fourth day?", options: ["Fish", "Sun, moon, and stars", "Animals", "Man"], correct: 1, explanation: "God created the sun, moon, and stars to give light and mark time." },
        { question: "What did God create on the fifth day?", options: ["Land", "Fish and birds", "Animals", "Plants"], correct: 1, explanation: "God created all the fish in the sea and birds in the sky on the fifth day." },
        { question: "What did God create on the sixth day?", options: ["Rest", "Animals and man", "Plants", "Light"], correct: 1, explanation: "God created all the land animals and then created man in His own image." },
        { question: "What did God do on the seventh day?", options: ["Created more", "Rested", "Made animals", "Planted trees"], correct: 1, explanation: "God rested on the seventh day after creating everything and blessed it as a holy day." },
        { question: "What was the first woman's name?", options: ["Mary", "Eve", "Sarah", "Rebecca"], correct: 1, explanation: "Eve was created from Adam's rib to be his companion in the Garden of Eden." },
        { question: "What tree was forbidden in the garden?", options: ["Apple tree", "Tree of Knowledge", "Palm tree", "Oak tree"], correct: 1, explanation: "God told Adam and Eve not to eat from the Tree of Knowledge of Good and Evil." },
        { question: "Who tempted Eve?", options: ["Adam", "Serpent", "God", "Angel"], correct: 1, explanation: "The serpent (Satan) tempted Eve to eat the forbidden fruit from the tree." },
        { question: "What happened when Adam and Eve ate the fruit?", options: ["Nothing", "They became like God", "They died", "They were happy"], correct: 1, explanation: "After eating the fruit, Adam and Eve realized they were naked and became ashamed." },
        { question: "What did God give Adam and Eve before they left?", options: ["Gold", "Clothes", "Food", "Money"], correct: 1, explanation: "God made clothes from animal skins for Adam and Eve before they left the garden." },
        { question: "How many days did God take to create everything?", options: ["5 days", "6 days", "7 days", "8 days"], correct: 1, explanation: "God created the world in 6 days and rested on the 7th day." },
        { question: "What did God create first?", options: ["Light", "Land", "Animals", "Man"], correct: 0, explanation: "On the first day, God said 'Let there be light' and there was light." },
        { question: "What did God create last?", options: ["Animals", "Man", "Woman", "Plants"], correct: 2, explanation: "Eve was created last, from Adam's rib, to be his companion." },
        { question: "Where did Adam and Eve hide after eating the fruit?", options: ["Behind a tree", "In a cave", "In the bushes", "Under the water"], correct: 2, explanation: "Adam and Eve hid among the trees of the garden because they were ashamed." },
        { question: "What did God use to create Adam?", options: ["Clay", "Dust of the ground", "Water", "Fire"], correct: 1, explanation: "God formed Adam from the dust of the ground and breathed life into him." },
        { question: "What did God create to give light during the day?", options: ["Moon", "Sun", "Stars", "Fire"], correct: 1, explanation: "God created the sun to rule the day and give light to the earth." },
        { question: "What did God create to give light at night?", options: ["Sun", "Moon and stars", "Fire", "Lightning"], correct: 1, explanation: "God created the moon and stars to give light during the night." },
        { question: "What did God tell Adam and Eve to do in the garden?", options: ["Rest", "Take care of it", "Leave it alone", "Build a house"], correct: 1, explanation: "God told Adam to work the garden and take care of it." },
        { question: "What happened to the serpent after tempting Eve?", options: ["Nothing", "It was cursed", "It became good", "It disappeared"], correct: 1, explanation: "God cursed the serpent to crawl on its belly and eat dust all its life." },
        { question: "What did God promise about the woman's offspring?", options: ["Nothing special", "They would be wise", "They would crush the serpent's head", "They would be powerful"], correct: 2, explanation: "God promised that the woman's offspring would crush the serpent's head." }
      ],
      2: [
        { question: "Who led the Israelites out of Egypt?", options: ["David", "Moses", "Jesus", "Noah"], correct: 1, explanation: "Moses was chosen by God to lead the Israelites out of slavery in Egypt." },
        { question: "What sea did God part for the Israelites?", options: ["Blue Sea", "Red Sea", "Green Sea", "Yellow Sea"], correct: 1, explanation: "God parted the Red Sea so the Israelites could escape from the Egyptian army." },
        { question: "Who was the Egyptian ruler called?", options: ["King", "Pharaoh", "Prince", "Duke"], correct: 1, explanation: "The ruler of Egypt was called Pharaoh, who refused to let the Israelites go." },
        { question: "Where was baby Moses found?", options: ["In a house", "In a basket", "In a tree", "In a cave"], correct: 1, explanation: "Baby Moses was found in a basket floating in the Nile River to save him from Pharaoh's order." },
        { question: "Who found baby Moses?", options: ["A shepherd", "Pharaoh's daughter", "A slave", "A soldier"], correct: 1, explanation: "Pharaoh's daughter found Moses in the basket and adopted him as her son." },
        { question: "What was Moses doing when God spoke to him?", options: ["Sleeping", "Tending sheep", "Praying", "Eating"], correct: 1, explanation: "Moses was tending sheep in the wilderness when God spoke to him from a burning bush." },
        { question: "What did God turn Moses' staff into?", options: ["A sword", "A snake", "A bird", "A fish"], correct: 1, explanation: "God turned Moses' staff into a snake as a sign of His power to Pharaoh." },
        { question: "How many plagues did God send to Egypt?", options: ["7", "10", "12", "5"], correct: 1, explanation: "God sent ten plagues to Egypt to convince Pharaoh to let the Israelites go." },
        { question: "What was the first plague?", options: ["Frogs", "Blood", "Lice", "Flies"], correct: 1, explanation: "The first plague was turning the Nile River into blood, making it undrinkable." },
        { question: "What was the last plague?", options: ["Darkness", "Death of firstborn", "Locusts", "Boils"], correct: 1, explanation: "The last plague was the death of all firstborn sons in Egypt, which finally convinced Pharaoh." },
        { question: "What did the Israelites eat in the wilderness?", options: ["Bread", "Manna", "Fish", "Fruit"], correct: 1, explanation: "God provided manna, a special bread from heaven, for the Israelites to eat in the wilderness." },
        { question: "How many commandments did God give Moses?", options: ["5", "10", "12", "15"], correct: 1, explanation: "God gave Moses the Ten Commandments on Mount Sinai to guide His people." },
        { question: "What mountain did Moses receive the commandments on?", options: ["Mount Zion", "Mount Sinai", "Mount Carmel", "Mount Tabor"], correct: 1, explanation: "Moses received the Ten Commandments from God on Mount Sinai." },
        { question: "How long did the Israelites wander in the wilderness?", options: ["20 years", "30 years", "40 years", "50 years"], correct: 2, explanation: "The Israelites wandered in the wilderness for 40 years before entering the Promised Land." },
        { question: "What did God send to guide the Israelites?", options: ["A star", "A pillar of cloud and fire", "An angel", "A bird"], correct: 1, explanation: "God sent a pillar of cloud by day and fire by night to guide the Israelites through the wilderness." },
        { question: "What was Moses' brother's name?", options: ["Aaron", "Joshua", "Caleb", "Miriam"], correct: 0, explanation: "Aaron was Moses' older brother who helped him speak to Pharaoh." },
        { question: "What did God provide when the Israelites complained about food?", options: ["Bread", "Manna", "Fish", "Meat"], correct: 1, explanation: "God provided manna (bread from heaven) every morning for the Israelites." },
        { question: "What happened when Moses struck the rock?", options: ["Nothing", "Water came out", "Fire came out", "Oil came out"], correct: 1, explanation: "When Moses struck the rock with his staff, water flowed out for the people to drink." },
        { question: "Who became the leader after Moses died?", options: ["Aaron", "Joshua", "Caleb", "Eleazar"], correct: 1, explanation: "Joshua was chosen by God to lead the Israelites into the Promised Land after Moses died." },
        { question: "What did God do to the Egyptian army at the Red Sea?", options: ["Nothing", "Drowned them", "Turned them back", "Made them sick"], correct: 1, explanation: "God caused the waters to return and drown the Egyptian army that was chasing the Israelites." },
        { question: "What was the second plague?", options: ["Blood", "Frogs", "Lice", "Flies"], correct: 1, explanation: "The second plague was frogs that covered the land of Egypt." },
        { question: "What did the Israelites build in the wilderness?", options: ["A temple", "A tabernacle", "A city", "A tower"], correct: 1, explanation: "The Israelites built a tabernacle (tent) where God would dwell among them." },
        { question: "Who made the golden calf?", options: ["Moses", "Aaron", "Joshua", "Miriam"], correct: 1, explanation: "Aaron made a golden calf for the people to worship while Moses was on the mountain." },
        { question: "What did Moses do when he saw the golden calf?", options: ["Nothing", "Broke the tablets", "Worshipped it", "Smiled"], correct: 1, explanation: "Moses was so angry that he threw down and broke the stone tablets with the Ten Commandments." }
      ]
    }
  },
  'ages-7-9': {
    hangmanWords: {
      1: ['CREATION', 'GARDEN', 'EDEN', 'ADAM', 'EVE', 'SERPENT', 'FORBIDDEN', 'FRUIT', 'LIGHT', 'DARKNESS', 'HEAVENS', 'EARTH', 'SEAS', 'LAND', 'PLANTS', 'TREES', 'ANIMALS', 'BIRDS', 'FISH', 'MAN', 'WOMAN', 'REST', 'SABBATH', 'GOOD', 'VERY GOOD', 'BLESSING'],
      2: ['EXODUS', 'MOSES', 'PHARAOH', 'PLAGUES', 'PASSOVER', 'RED SEA', 'WILDERNESS', 'MANNA', 'QUAIL', 'WATER', 'ROCK', 'TEN COMMANDMENTS', 'TABLETS', 'MOUNT SINAI', 'PILLAR', 'CLOUD', 'FIRE', 'ARK', 'COVENANT', 'LAW', 'PROMISED LAND', 'JOSHUA', 'CANAAN', 'ISRAELITES', 'EGYPTIANS', 'SLAVERY', 'FREEDOM'],
      3: ['DAVID', 'GOLIATH', 'BETHLEHEM', 'HARP', 'SHEPHERD', 'SAUL', 'JONATHAN', 'PSALMS', 'COURAGE', 'FAITH', 'VICTORY', 'GIANT', 'PHILISTINES', 'STONE', 'SLING', 'ARMOR', 'SWORD', 'SPEAR', 'SHIELD', 'KING', 'THRONE', 'JERUSALEM', 'TEMPLE', 'COVENANT', 'PROMISE', 'BLESSING', 'ANNOINTING'],
      4: ['CRUCIFIXION', 'CALVARY', 'DISCIPLES', 'SALVATION', 'REDEMPTION', 'JESUS', 'CHRIST', 'MESSIAH', 'SAVIOR', 'LORD', 'SIN', 'FORGIVENESS', 'GRACE', 'MERCY', 'LOVE', 'SACRIFICE', 'BLOOD', 'CROSS', 'THORNS', 'NAILS', 'TRIAL', 'PILATE', 'JEWS', 'ROMANS', 'GUARDS', 'TOMB', 'BURIAL'],
      5: ['RESURRECTION', 'EASTER', 'ASCENSION', 'HOLY SPIRIT', 'PENTECOST', 'RISEN', 'ALIVE', 'VICTORY', 'HOPE', 'NEW LIFE', 'MARY', 'MAGDALENE', 'APOSTLES', 'PETER', 'JOHN', 'THOMAS', 'DOUBT', 'FAITH', 'WITNESS', 'GOSPEL', 'CHURCH', 'BELIEVERS', 'BAPTISM', 'COMMUNION', 'PRAYER', 'WORSHIP', 'ETERNAL LIFE']
    },
    triviaQuestions: {
      1: [
        { question: "How many days did God take to create the world?", options: ["5 days", "6 days", "7 days", "8 days"], correct: 1 },
        { question: "What was forbidden in the Garden of Eden?", options: ["Apples", "The Tree of Knowledge", "Animals", "Water"], correct: 1 },
        { question: "Who was created first?", options: ["Eve", "Adam", "Animals", "Angels"], correct: 1 },
        { question: "What did God create on the first day?", options: ["Land", "Light", "Animals", "Man"], correct: 1 },
        { question: "What did God call the light and darkness?", options: ["Day and night", "Morning and evening", "Sun and moon", "Good and evil"], correct: 0 },
        { question: "What did God separate on the second day?", options: ["Land and sea", "Waters above and below", "Light and dark", "Good and evil"], correct: 1 },
        { question: "What did God create on the third day?", options: ["Sun and moon", "Fish and birds", "Land and plants", "Animals"], correct: 2 },
        { question: "What did God create on the fourth day?", options: ["Fish", "Sun, moon, and stars", "Animals", "Man"], correct: 1 },
        { question: "What did God bless on the fifth day?", options: ["The land", "The fish and birds", "The animals", "Man"], correct: 1 },
        { question: "What did God create on the sixth day?", options: ["Rest", "Animals and man", "Plants", "Light"], correct: 1 },
        { question: "What did God do on the seventh day?", options: ["Created more", "Rested", "Made animals", "Planted trees"], correct: 1 },
        { question: "What did God give man to eat?", options: ["Animals", "Every plant and fruit", "Bread only", "Fish"], correct: 1 },
        { question: "What was the first man's job?", options: ["To rest", "To tend the garden", "To build", "To hunt"], correct: 1 },
        { question: "Who tempted Eve in the garden?", options: ["Adam", "The serpent", "God", "An angel"], correct: 1 },
        { question: "What happened when they ate the fruit?", options: ["Nothing", "Their eyes were opened", "They died immediately", "They became gods"], correct: 1 }
      ],
      2: [
        { question: "How many plagues did God send to Egypt?", options: ["7", "10", "12", "5"], correct: 1 },
        { question: "What was Moses' staff turned into?", options: ["A sword", "A snake", "A bird", "A fish"], correct: 1 },
        { question: "How many commandments did God give Moses?", options: ["5", "10", "12", "15"], correct: 1 },
        { question: "What was the first plague?", options: ["Frogs", "Blood", "Lice", "Flies"], correct: 1 },
        { question: "What was the last plague?", options: ["Darkness", "Death of firstborn", "Locusts", "Boils"], correct: 1 },
        { question: "What did the Israelites eat in the wilderness?", options: ["Bread", "Manna", "Fish", "Fruit"], correct: 1 },
        { question: "How long did the Israelites wander in the wilderness?", options: ["20 years", "30 years", "40 years", "50 years"], correct: 2 },
        { question: "What mountain did Moses receive the commandments on?", options: ["Mount Zion", "Mount Sinai", "Mount Carmel", "Mount Tabor"], correct: 1 },
        { question: "What did God send to guide the Israelites?", options: ["A star", "A pillar of cloud and fire", "An angel", "A bird"], correct: 1 },
        { question: "Who found baby Moses?", options: ["A shepherd", "Pharaoh's daughter", "A slave", "A soldier"], correct: 1 },
        { question: "Where was baby Moses found?", options: ["In a house", "In a basket", "In a tree", "In a cave"], correct: 1 },
        { question: "What was Moses doing when God spoke to him?", options: ["Sleeping", "Tending sheep", "Praying", "Eating"], correct: 1 },
        { question: "What did God tell Moses his name was?", options: ["Lord", "I AM WHO I AM", "Almighty", "Most High"], correct: 1 },
        { question: "What did Pharaoh do when Moses asked to let the people go?", options: ["Let them go", "Refused", "Asked for time", "Made them work harder"], correct: 3 },
        { question: "What did the Israelites put on their doorposts during Passover?", options: ["Gold", "Blood of a lamb", "Salt", "Oil"], correct: 1 }
      ]
    }
  },
  'ages-10-12': {
    hangmanWords: {
      1: ['CREATION', 'GARDEN OF EDEN', 'ADAM AND EVE', 'SERPENT', 'FORBIDDEN'],
      2: ['EXODUS', 'MOSES', 'PHARAOH', 'TEN PLAGUES', 'RED SEA'],
      3: ['DAVID AND GOLIATH', 'BETHLEHEM', 'SHEPHERD', 'PSALMS', 'KING'],
      4: ['CRUCIFIXION', 'CALVARY', 'DISCIPLES', 'SALVATION', 'REDEMPTION'],
      5: ['RESURRECTION', 'EASTER', 'ASCENSION', 'HOLY SPIRIT', 'PENTECOST']
    },
    triviaQuestions: {
      1: [
        { question: "What did God create on the first day?", options: ["Land", "Light", "Animals", "Man"], correct: 1 },
        { question: "What tree was in the center of the Garden of Eden?", options: ["Apple Tree", "Tree of Life", "Tree of Knowledge", "Palm Tree"], correct: 2 },
        { question: "Who tempted Eve to eat the forbidden fruit?", options: ["Adam", "Serpent", "God", "Angel"], correct: 1 }
      ],
      2: [
        { question: "What was the last plague in Egypt?", options: ["Frogs", "Death of Firstborn", "Locusts", "Darkness"], correct: 1 },
        { question: "How long did the Israelites wander in the wilderness?", options: ["20 years", "30 years", "40 years", "50 years"], correct: 2 },
        { question: "What mountain did Moses receive the Ten Commandments on?", options: ["Mount Sinai", "Mount Zion", "Mount Carmel", "Mount Tabor"], correct: 0 }
      ]
    }
  },
  'ages-13-15': {
    hangmanWords: {
      1: ['CREATION', 'GARDEN OF EDEN', 'ADAM AND EVE', 'SERPENT', 'FORBIDDEN FRUIT'],
      2: ['EXODUS', 'MOSES', 'PHARAOH', 'TEN PLAGUES', 'RED SEA CROSSING'],
      3: ['DAVID AND GOLIATH', 'BETHLEHEM', 'SHEPHERD KING', 'PSALMS', 'COVENANT'],
      4: ['CRUCIFIXION', 'CALVARY', 'DISCIPLES', 'SALVATION', 'REDEMPTION'],
      5: ['RESURRECTION', 'EASTER', 'ASCENSION', 'HOLY SPIRIT', 'PENTECOST']
    },
    triviaQuestions: {
      1: [
        { question: "What does 'Elohim' mean in Hebrew?", options: ["Lord", "God", "Creator", "Savior"], correct: 1 },
        { question: "What was Adam's role in the Garden?", options: ["Guardian", "Farmer", "Priest", "King"], correct: 0 },
        { question: "What did God do on the seventh day?", options: ["Created man", "Rested", "Made animals", "Planted trees"], correct: 1 }
      ],
      2: [
        { question: "What was Moses' original name meaning?", options: ["Drawn out", "Prince", "Prophet", "Leader"], correct: 0 },
        { question: "Which plague was the first?", options: ["Frogs", "Blood", "Lice", "Flies"], correct: 1 },
        { question: "What did the Israelites eat in the wilderness?", options: ["Bread", "Manna", "Fish", "Fruit"], correct: 1 }
      ]
    }
  },
  'ages-16-18': {
    hangmanWords: {
      1: ['CREATION', 'GARDEN OF EDEN', 'ADAM AND EVE', 'SERPENT', 'FORBIDDEN FRUIT'],
      2: ['EXODUS', 'MOSES', 'PHARAOH', 'TEN PLAGUES', 'RED SEA CROSSING'],
      3: ['DAVID AND GOLIATH', 'BETHLEHEM', 'SHEPHERD KING', 'PSALMS', 'COVENANT'],
      4: ['CRUCIFIXION', 'CALVARY', 'DISCIPLES', 'SALVATION', 'REDEMPTION'],
      5: ['RESURRECTION', 'EASTER', 'ASCENSION', 'HOLY SPIRIT', 'PENTECOST']
    },
    triviaQuestions: {
      1: [
        { question: "What theological concept is introduced in Genesis 1:1?", options: ["Trinity", "Creation ex nihilo", "Incarnation", "Atonement"], correct: 1 },
        { question: "What does 'imago Dei' mean?", options: ["Image of God", "Son of God", "Word of God", "Love of God"], correct: 0 },
        { question: "What was the significance of the tree of knowledge?", options: ["Life", "Wisdom", "Good and Evil", "Eternal Life"], correct: 2 }
      ],
      2: [
        { question: "What does 'Yahweh' mean?", options: ["I am who I am", "Lord of hosts", "God Almighty", "Most High"], correct: 0 },
        { question: "What was the theological significance of the plagues?", options: ["Punishment", "God's power over Egyptian gods", "Testing faith", "Natural disasters"], correct: 1 },
        { question: "What covenant was established at Sinai?", options: ["Abrahamic", "Davidic", "Mosaic", "New"], correct: 2 }
      ]
    }
  }
};

