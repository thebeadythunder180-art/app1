
import { Exercise, HabitInfo, ScheduleDay } from './types';

export const EXERCISE_DB: Record<string, Exercise> = {
  'bike': {
    id: 'bike',
    name: 'Bike Cardio',
    category: 'cardio',
    duration: '30–45 min',
    why: 'Low resistance, high cadence cycling helps burn calories without triggering muscle hypertrophy in the thighs.',
    instructions: [
      'Adjust seat height so your leg has a slight bend at the bottom.',
      'Set resistance to level 1 or 2 (very low).',
      'Pedal fast (80-90 RPM).',
      'Maintain an upright or slightly leaned forward posture.'
    ],
    cues: ['Keep it light', 'Fast feet', 'Breathe steadily'],
    mistakes: ['Using high resistance (this builds bulk)', 'Slouching over handles'],
    image: 'https://picsum.photos/seed/bike/400/300'
  },
  'walking': {
    id: 'walking',
    name: 'Walking',
    category: 'cardio',
    duration: '20–40 min',
    why: 'Steady-state walking on flat ground is excellent for overall fat loss while keeping leg muscles lean.',
    instructions: [
      'Walk on flat surfaces as much as possible.',
      'Maintain a brisk pace where you can still talk.',
      'Swing arms naturally.'
    ],
    cues: ['Heel to toe roll', 'Engage core', 'Eyes forward'],
    mistakes: ['Heavy heel striking', 'Walking on steep inclines'],
    image: 'https://picsum.photos/seed/walking/400/300'
  },
  'db-bench': {
    id: 'db-bench',
    name: 'Dumbbell Bench Press',
    category: 'workout',
    duration: '15 min',
    why: 'Builds upper body definition to create a balanced silhouette.',
    instructions: [
      'Lie back on a bench with a dumbbell in each hand.',
      'Press weights up until arms are straight.',
      'Lower slowly until elbows are slightly below the bench.'
    ],
    cues: ['Drive through the chest', 'Control the descent', 'Feet flat on floor'],
    mistakes: ['Bouncing weights off chest', 'Arching back excessively'],
    image: 'https://picsum.photos/seed/bench/400/300'
  },
  'db-row': {
    id: 'db-row',
    name: 'One-Arm Dumbbell Row',
    category: 'workout',
    duration: '15 min',
    why: 'Strengthens the back and improves posture.',
    instructions: [
      'Place one hand and knee on a bench.',
      'Pull the dumbbell toward your hip.',
      'Squeeze shoulder blade at the top.'
    ],
    cues: ['Elbow to hip', 'Keep back flat', 'Don\'t twist torso'],
    mistakes: ['Using momentum', 'Rounding the spine'],
    image: 'https://picsum.photos/seed/row/400/300'
  },
  'lat-raise': {
    id: 'lat-raise',
    name: 'Lateral Raise',
    category: 'workout',
    duration: '10 min',
    why: 'Widens shoulders slightly to make the waist and lower body look smaller in comparison.',
    instructions: [
      'Stand tall with dumbbells at your sides.',
      'Raise arms out to the sides until level with shoulders.',
      'Lower slowly.'
    ],
    cues: ['Lead with elbows', 'Slight bend in arms', 'Don\'t shrug'],
    mistakes: ['Swinging the body', 'Raising weights above head'],
    image: 'https://picsum.photos/seed/raise/400/300'
  },
  'bicep-curl': { id: 'bicep-curl', name: 'Dumbbell Bicep Curl', category: 'workout', duration: '5 min', why: 'Upper body maintenance.', instructions: ['Curl weights toward shoulders.', 'Keep elbows pinned to sides.'], cues: ['No swinging', 'Slow down'], mistakes: ['Using back to lift'], image: 'https://picsum.photos/seed/curl/400/300' },
  'tricep-ext': { id: 'tricep-ext', name: 'Tricep Extension', category: 'workout', duration: '5 min', why: 'Upper body maintenance.', instructions: ['Hold dumbbell overhead with both hands.', 'Lower behind head and extend upward.'], cues: ['Keep elbows in'], mistakes: ['Flaring elbows out'], image: 'https://picsum.photos/seed/ext/400/300' },
  'plank': { id: 'plank', name: 'Forearm Plank', category: 'workout', duration: '5 min', why: 'Core stability without adding bulk.', instructions: ['Hold a pushup-like position on forearms.', 'Keep body in a straight line.'], cues: ['Squeeze glutes', 'Tight core'], mistakes: ['Sagging hips', 'Poking butt up'], image: 'https://picsum.photos/seed/plank/400/300' },
  'bw-squat': { id: 'bw-squat', name: 'Bodyweight Squat', category: 'workout', duration: '5 min', why: 'Maintenance only - don\'t use weights here to avoid building bulk.', instructions: ['Sit back like into a chair.', 'Keep chest up.'], cues: ['Weight on heels'], mistakes: ['Letting knees cave in'], image: 'https://picsum.photos/seed/squat/400/300' },
  'calf-raise': { id: 'calf-raise', name: 'Standing Calf Raise', category: 'workout', duration: '5 min', why: 'Calf definition.', instructions: ['Rise up onto toes.', 'Hold briefly at top.'], cues: ['Full range of motion'], mistakes: ['Bouncing'], image: 'https://picsum.photos/seed/calf/400/300' },
  'quad-stretch': { id: 'quad-stretch', name: 'Quad Stretch', category: 'stretch', duration: '5 min', why: 'Reduces muscle tension for a smoother look.', instructions: ['Stand on one leg, pull heel toward glute.', 'Keep knees close together.'], cues: ['Push hips forward', '30s per side'], mistakes: ['Leaning forward'], image: 'https://picsum.photos/seed/quadstretch/400/300' },
  'hamstring-stretch': { id: 'hamstring-stretch', name: 'Hamstring Stretch', category: 'stretch', duration: '5 min', why: 'Muscle flexibility.', instructions: ['Sit with one leg out.', 'Reach toward toes gently.'], cues: ['Flat back', '30s per side'], mistakes: ['Locking knees'], image: 'https://picsum.photos/seed/ham/400/300' },
  'glute-stretch': { id: 'glute-stretch', name: 'Glute Figure-4 Stretch', category: 'stretch', duration: '5 min', why: 'Elongates gluteal muscles.', instructions: ['Lie on back, cross ankle over opposite knee.', 'Pull bottom leg toward chest.'], cues: ['Breathe into the hip', '30s per side'], mistakes: ['Straining neck'], image: 'https://picsum.photos/seed/glutestretch/400/300' },
  'hip-flexor': { id: 'hip-flexor', name: 'Hip Flexor Stretch', category: 'stretch', duration: '5 min', why: 'Releases tightness.', instructions: ['Lunge with one knee on floor.', 'Push hips forward gently.'], cues: ['Stay upright', '30s per side'], mistakes: ['Arching lower back'], image: 'https://picsum.photos/seed/hip/400/300' },
};

export const HABITS_DB: Record<string, HabitInfo> = {
  'breakfast': {
    id: 'breakfast',
    name: 'Breakfast',
    category: 'meal',
    duration: '5 min',
    importance: 'Starting your day with protein stabilizes energy and prevents late-day cravings.',
    portionGuide: 'Focus on high protein, low sugar.',
    examples: ['2-3 Eggs', 'Greek Yogurt', 'Dhal (Lentils)'],
    avoid: 'Avoid sugary cereals or heavy pancakes.'
  },
  'lunch': {
    id: 'lunch',
    name: 'Lunch',
    category: 'meal',
    duration: '5 min',
    importance: 'The main fueling meal. Moderate carbs provide energy for your job/activity.',
    portionGuide: '1 palm protein, 1 fist complex carbs, 2 fists veg.',
    examples: ['Tuna salad', 'Chicken with brown rice', 'Lentil soup'],
    avoid: 'Avoid deep-fried fast food or large white-bread sandwiches.'
  },
  'dinner': {
    id: 'dinner',
    name: 'Dinner',
    category: 'meal',
    duration: '5 min',
    importance: 'Reducing carbs in the evening minimizes fat storage during sleep.',
    portionGuide: 'High protein and high fiber vegetables.',
    examples: ['Baked fish', 'Tofu stir-fry', 'Chicken breast with greens'],
    avoid: 'Avoid large portions of rice, pasta, or bread before bed.'
  },
  'snacks': {
    id: 'snacks',
    name: 'Snacks',
    category: 'meal',
    duration: '2-3 min',
    importance: 'Keeps metabolism active and prevents overeating at main meals.',
    portionGuide: 'Small handful size.',
    examples: ['Raw nuts', 'Small fruit', 'Hard boiled egg'],
    avoid: 'Avoid chips, biscuits, or sugary granola bars.'
  },
  'water': {
    id: 'water',
    name: 'Water Intake',
    category: 'habit',
    duration: '1 min',
    importance: 'Hydration reduces bloating and keeps the lean-out process efficient.',
    portionGuide: '2-3 Litres daily.',
    examples: ['Plain water', 'Herbal tea'],
    avoid: 'Avoid sugary soft drinks.'
  },
  'sleep': {
    id: 'sleep',
    name: 'Sleep Quality',
    category: 'habit',
    duration: '1 min',
    importance: 'Sleep is when your body repairs and regulates hormones for fat loss.',
    portionGuide: '7-9 hours per night.',
    examples: ['Consistent bedtime', 'No screens 30m before bed'],
    avoid: 'Avoid caffeine late in the day.'
  },
  'notes': {
    id: 'notes',
    name: 'Notes & Reflections',
    category: 'habit',
    duration: '2 min',
    importance: 'Mental check-ins help track non-scale victories like clothing fit.',
    portionGuide: 'Write 1-2 sentences.',
    examples: ['"Feeling energized"', '"Jeans fit better"'],
    avoid: 'Avoid self-criticism; focus on progress.'
  }
};

export const WEEKLY_SCHEDULE: ScheduleDay[] = [
  { day: 'Monday', tasks: ['db-bench', 'db-row', 'lat-raise', 'bicep-curl', 'tricep-ext', 'plank', 'bike', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
  { day: 'Tuesday', tasks: ['walking', 'quad-stretch', 'glute-stretch', 'hamstring-stretch', 'hip-flexor', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
  { day: 'Wednesday', tasks: ['db-bench', 'db-row', 'lat-raise', 'bicep-curl', 'tricep-ext', 'plank', 'bike', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
  { day: 'Thursday', tasks: ['walking', 'quad-stretch', 'glute-stretch', 'hamstring-stretch', 'hip-flexor', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
  { day: 'Friday', tasks: ['db-bench', 'db-row', 'lat-raise', 'bicep-curl', 'tricep-ext', 'plank', 'bike', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
  { day: 'Saturday', tasks: ['bike', 'walking', 'quad-stretch', 'glute-stretch', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
  { day: 'Sunday', tasks: ['quad-stretch', 'glute-stretch', 'hamstring-stretch', 'hip-flexor', 'breakfast', 'lunch', 'dinner', 'snacks', 'water', 'sleep', 'notes'] },
];

export const THIGH_COMPOSITION_GUIDE = {
  title: "Understanding Thigh Progress",
  sections: [
    {
      heading: "Fat vs. Muscle: How to tell?",
      content: [
        "Pinch Test: Relax your leg. If you can pinch a significant amount of soft tissue, it is likely fat.",
        "Flex Test: Flex your quad hard. If it feels firm but you can still pinch soft tissue on top, you have good muscle tone with a fat layer covering it.",
        "Sitting Test: Fat spreads more when sitting. This is normal composition, not a failure of training."
      ]
    },
    {
      heading: "Why are my thighs last to lean out?",
      content: [
        "Genetics: For many males, lower body fat is the last to mobilize. You might see your face and waist lean out 2-4 weeks before your thighs.",
        "Visual Lag: Your thighs are often the 'stubborn' area. Don't increase intensity—just maintain consistency.",
        "De-bulking: If you previously did heavy weights, it takes time for muscle volume to reduce through high-cadence cardio."
      ]
    }
  ]
};

export const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
