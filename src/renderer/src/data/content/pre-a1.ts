import type { Lesson, ReviewState } from '@renderer/data/academy'

/**
 * Pre-A1 lessons, written for ages 5–8 starting out in English.
 * Each lesson is a draft until an educator and an age-safety reviewer approve it.
 * Ids follow the catalog pattern: prea1-<unit>-<number>.
 */
interface DraftLesson {
  unitId: 'p1' | 'p2' | 'p3'
  number: number
  title: string
  objective: string
  vocabulary: string[]
  sentences: string[]
  check: { prompt: string; answer: string; options: string[] }
}

const drafts: DraftLesson[] = [
  {
    unitId: 'p1',
    number: 1,
    title: 'Hello and goodbye',
    objective: 'Say hello and goodbye, and greet a friend.',
    vocabulary: ['hello', 'hi', 'bye', 'see you'],
    sentences: ['Hello!', 'Hi, how are you?', 'Bye, see you!'],
    check: { prompt: 'Which word means goodbye?', answer: 'bye', options: ['bye', 'cat', 'blue'] }
  },
  {
    unitId: 'p1',
    number: 2,
    title: 'My name is',
    objective: 'Ask and answer “What is your name?”.',
    vocabulary: ['name', 'my', 'your', 'what'],
    sentences: ['What is your name?', 'My name is Mia.'],
    check: {
      prompt: 'Which word asks for a name?',
      answer: 'what',
      options: ['what', 'blue', 'bye']
    }
  },
  {
    unitId: 'p1',
    number: 3,
    title: 'How I feel',
    objective: 'Say how you feel using simple feeling words.',
    vocabulary: ['happy', 'sad', 'tired', 'hungry'],
    sentences: ['I am happy.', 'I am tired.', 'I am hungry.'],
    check: {
      prompt: 'Which word means a good feeling?',
      answer: 'happy',
      options: ['happy', 'sad', 'tired']
    }
  },
  {
    unitId: 'p1',
    number: 4,
    title: 'Colours',
    objective: 'Name four colours and describe things with them.',
    vocabulary: ['red', 'blue', 'green', 'yellow'],
    sentences: ['The ball is red.', 'The grass is green.', 'The sun is yellow.'],
    check: {
      prompt: 'What colour is the grass?',
      answer: 'green',
      options: ['green', 'red', 'yellow']
    }
  },
  {
    unitId: 'p1',
    number: 5,
    title: 'Numbers one to five',
    objective: 'Count from one to five and say how many things you see.',
    vocabulary: ['one', 'two', 'three', 'four', 'five'],
    sentences: ['I have two hands.', 'I see three birds.', 'One, two, three, four, five!'],
    check: { prompt: 'How many hands do you have?', answer: 'two', options: ['two', 'five', 'one'] }
  },
  {
    unitId: 'p1',
    number: 6,
    title: 'Please and thank you',
    objective: 'Use please and thank you, and answer yes or no.',
    vocabulary: ['please', 'thank you', 'yes', 'no'],
    sentences: ['Please, can I have water?', 'Thank you!', 'Yes, please.', 'No, thank you.'],
    check: {
      prompt: 'Which words say you are grateful?',
      answer: 'thank you',
      options: ['thank you', 'please', 'no']
    }
  },
  {
    unitId: 'p2',
    number: 1,
    title: 'Good morning',
    objective: 'Say good morning and talk about breakfast.',
    vocabulary: ['morning', 'night', 'breakfast', 'wake up'],
    sentences: ['Good morning!', 'I wake up in the morning.', 'I eat breakfast.'],
    check: {
      prompt: 'Which word is the opposite of morning?',
      answer: 'night',
      options: ['night', 'breakfast', 'wake up']
    }
  },
  {
    unitId: 'p2',
    number: 2,
    title: 'I brush my teeth',
    objective: 'Describe your morning routine with simple verbs.',
    vocabulary: ['brush', 'teeth', 'wash', 'face'],
    sentences: ['I brush my teeth.', 'I wash my face.'],
    check: {
      prompt: 'What do you do with your teeth?',
      answer: 'brush',
      options: ['brush', 'wash', 'sleep']
    }
  },
  {
    unitId: 'p2',
    number: 3,
    title: 'My school bag',
    objective: 'Talk about things you take to school.',
    vocabulary: ['school', 'bag', 'book', 'pencil'],
    sentences: ['I go to school.', 'I have a red bag.', 'I write with a pencil.'],
    check: {
      prompt: 'What do you write with?',
      answer: 'pencil',
      options: ['pencil', 'bag', 'school']
    }
  },
  {
    unitId: 'p2',
    number: 4,
    title: 'Food I like',
    objective: 'Say what foods and drinks you like.',
    vocabulary: ['apple', 'milk', 'bread', 'water'],
    sentences: ['I like apples.', 'I drink milk.', 'Can I have some bread?'],
    check: { prompt: 'Which one is a drink?', answer: 'milk', options: ['milk', 'apple', 'bread'] }
  },
  {
    unitId: 'p2',
    number: 5,
    title: 'Bedtime',
    objective: 'Say goodnight and talk about going to sleep.',
    vocabulary: ['bed', 'sleep', 'pillow', 'goodnight'],
    sentences: ['It is time for bed.', 'I sleep on my pillow.', 'Goodnight!'],
    check: { prompt: 'Where do you sleep?', answer: 'bed', options: ['bed', 'school', 'park'] }
  },
  {
    unitId: 'p2',
    number: 6,
    title: 'My family',
    objective: 'Introduce the people in your family.',
    vocabulary: ['mum', 'dad', 'sister', 'brother'],
    sentences: ['This is my mum.', 'This is my dad.', 'I have one sister.'],
    check: {
      prompt: 'Who is your mum’s child?',
      answer: 'sister',
      options: ['sister', 'mum', 'dad']
    }
  },
  {
    unitId: 'p3',
    number: 1,
    title: 'Animals',
    objective: 'Name common animals and say what they do.',
    vocabulary: ['cat', 'dog', 'bird', 'fish'],
    sentences: ['The cat is soft.', 'The dog can run.', 'The bird can fly.', 'The fish can swim.'],
    check: { prompt: 'Which animal can fly?', answer: 'bird', options: ['bird', 'dog', 'fish'] }
  },
  {
    unitId: 'p3',
    number: 2,
    title: 'My body',
    objective: 'Name parts of your body.',
    vocabulary: ['head', 'hands', 'feet', 'eyes'],
    sentences: ['I have two eyes.', 'I touch my head.', 'I walk on my feet.'],
    check: { prompt: 'What do you see with?', answer: 'eyes', options: ['eyes', 'feet', 'hands'] }
  },
  {
    unitId: 'p3',
    number: 3,
    title: 'I can move',
    objective: 'Talk about what your body can do.',
    vocabulary: ['jump', 'run', 'walk', 'clap'],
    sentences: ['I can jump!', 'I can run fast.', 'Let’s clap our hands.'],
    check: {
      prompt: 'Which word means moving on your feet quickly?',
      answer: 'run',
      options: ['run', 'clap', 'walk']
    }
  },
  {
    unitId: 'p3',
    number: 4,
    title: 'My toys',
    objective: 'Name toys and say what you play with.',
    vocabulary: ['ball', 'doll', 'car', 'kite'],
    sentences: ['I play with a ball.', 'I have a red car.', 'My kite can fly high.'],
    check: { prompt: 'Which toy can you throw?', answer: 'ball', options: ['ball', 'kite', 'doll'] }
  },
  {
    unitId: 'p3',
    number: 5,
    title: 'Outside',
    objective: 'Describe things you see outside.',
    vocabulary: ['tree', 'sun', 'park', 'grass'],
    sentences: ['The sun is hot.', 'I play in the park.', 'There is a big tree.'],
    check: { prompt: 'Where do you play outside?', answer: 'park', options: ['park', 'bed', 'bag'] }
  },
  {
    unitId: 'p3',
    number: 6,
    title: 'Let’s play together',
    objective: 'Invite a friend to play and share.',
    vocabulary: ['play', 'friend', 'share', 'fun'],
    sentences: ['Let’s play together!', 'Can you share?', 'Playing with friends is fun.'],
    check: {
      prompt: 'What do you do with a friend?',
      answer: 'play',
      options: ['play', 'sleep', 'brush']
    }
  }
]

const reviewPending: {
  reviewState: ReviewState
  review: { educatorApproved: boolean; ageSafetyApproved: boolean }
} = {
  reviewState: 'draft',
  review: { educatorApproved: false, ageSafetyApproved: false }
}

/** Real Pre-A1 lessons that replace the generated placeholders with the same id. */
export const preA1Lessons: Lesson[] = drafts.map((d) => ({
  id: `prea1-${d.unitId}-${String(d.number).padStart(2, '0')}`,
  courseLevel: 'Pre-A1',
  unitId: d.unitId,
  title: d.title,
  objective: d.objective,
  duration: 10,
  type: 'Listen & say',
  status: 'Draft',
  vocabulary: d.vocabulary,
  transcript: d.sentences.join(' '),
  activities: d.sentences.map((sentence) => ({
    type: 'speak' as const,
    prompt: `Say: “${sentence}”`,
    answer: sentence
  })),
  assessment: { prompt: d.check.prompt, answer: d.check.answer, options: d.check.options },
  ...reviewPending
}))
