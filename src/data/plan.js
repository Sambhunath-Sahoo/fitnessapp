export const stats = [
  { num: '2H', label: 'Daily Training' },
  { num: '5', label: 'Workout Days' },
  { num: '~600', label: 'Cal/Day Burn' },
  { num: '8W', label: 'Visible Results' },
]

export const setupCopy = {
  home: { badge: '25Y · Male · Home Workout', sub: '2 sessions/day · No gym · Skipping + Bodyweight · Indian diet' },
  gym: { badge: '25Y · Male · Gym Workout', sub: '2 sessions/day · Gym Equipment · Machines + Free Weights · Indian diet' },
}

export const days = [
  {
    id: 'day1', num: '01', name: 'MONDAY — HIIT + CORE', type: 'High Intensity · Full Burn Day',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — HIIT Cardio', exercises: [
        { name: 'Warm-up: Easy skipping', detail: '5 min' },
        { name: 'Skipping — Fast pace', detail: '4 × 2 min' },
        { name: 'Burpees', detail: '4 × 15 reps' },
        { name: 'Mountain Climbers', detail: '4 × 40 sec' },
        { name: 'High Knees (on spot)', detail: '4 × 45 sec' },
        { name: 'Jump Squats', detail: '4 × 15 reps' },
        { name: 'Skipping — Cool down', detail: '3 min slow' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Core Blast', exercises: [
        { name: 'Plank Hold', detail: '3 × 60 sec' },
        { name: 'Bicycle Crunches', detail: '3 × 20 reps' },
        { name: 'Leg Raises', detail: '3 × 15 reps' },
        { name: 'Russian Twists', detail: '3 × 20 reps' },
        { name: 'Reverse Crunches', detail: '3 × 15 reps' },
        { name: 'Dead Bug', detail: '3 × 10 each' },
        { name: 'Stretching / Cool down', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'day2', num: '02', name: 'TUESDAY — STRENGTH + SKIPPING', type: 'Muscle Building · Fat Burn',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Upper Body Strength', exercises: [
        { name: 'Warm-up Skipping', detail: '5 min' },
        { name: 'Push-ups', detail: '4 × 15 reps' },
        { name: 'Wide Push-ups', detail: '3 × 12 reps' },
        { name: 'Diamond Push-ups', detail: '3 × 10 reps' },
        { name: 'Chair Dips (Triceps)', detail: '3 × 15 reps' },
        { name: 'Superman Holds', detail: '3 × 12 reps' },
        { name: 'Pike Push-ups', detail: '3 × 10 reps' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Skipping Intervals', exercises: [
        { name: 'Skipping — Normal pace', detail: '3 min' },
        { name: 'Skipping — High knees style', detail: '5 × 90 sec' },
        { name: 'Skipping — Double unders attempt', detail: '3 × 60 sec' },
        { name: 'Shadow Boxing', detail: '4 × 2 min' },
        { name: 'Jumping Jacks', detail: '3 × 50 reps' },
        { name: 'Cool down stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'day3', num: '03', name: 'WEDNESDAY — LOWER BODY + HIIT', type: 'Legs & Glutes · Metabolic Boost',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Lower Body Strength', exercises: [
        { name: 'Skipping warm-up', detail: '5 min' },
        { name: 'Bodyweight Squats', detail: '4 × 20 reps' },
        { name: 'Reverse Lunges', detail: '3 × 15 each leg' },
        { name: 'Glute Bridges', detail: '4 × 20 reps' },
        { name: 'Wall Sit', detail: '3 × 60 sec' },
        { name: 'Calf Raises', detail: '3 × 25 reps' },
        { name: 'Single Leg Glute Bridge', detail: '3 × 12 each' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — HIIT Circuit', exercises: [
        { name: 'Skipping — Fast', detail: '5 × 2 min' },
        { name: 'Squat Jumps', detail: '4 × 20 reps' },
        { name: 'Burpees', detail: '4 × 12 reps' },
        { name: 'Mountain Climbers', detail: '4 × 40 sec' },
        { name: 'Cool down + Stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'day4', num: '04', name: 'THURSDAY — ACTIVE RECOVERY', type: 'Rest Day · Light Movement',
    tags: ['rest'],
    sessions: [
      { type: 'morning', variant: 'rest', icon: '☀️', title: 'Morning — 6:00 AM (30 min) — Yoga & Mobility', exercises: [
        { name: 'Sun Salutation (Surya Namaskar)', detail: '10 rounds' },
        { name: 'Cat-Cow Stretch', detail: '2 min' },
        { name: "Child's Pose", detail: '2 min' },
        { name: 'Hip Flexor Stretch', detail: '2 min each' },
        { name: 'Deep breathing / Anulom Vilom', detail: '10 min' },
      ]},
      { type: 'evening', variant: 'rest', icon: '🌙', title: 'Evening — Light Walk (terrace/home) + Rest', exercises: [
        { name: 'Light walk (terrace/indoors)', detail: '20–30 min' },
        { name: 'Full body stretch', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'day5', num: '05', name: 'FRIDAY — MAX BURN DAY', type: 'Full Body · Peak Intensity',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Tabata + Skipping', exercises: [
        { name: 'Skipping — 10 min continuous', detail: '10 min' },
        { name: 'Tabata: Burpees (20s on/10s off)', detail: '8 rounds' },
        { name: 'Tabata: Mountain Climbers', detail: '8 rounds' },
        { name: 'Tabata: Jump Squats', detail: '8 rounds' },
        { name: 'Skipping — Finisher', detail: '5 min fast' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Full Body Strength', exercises: [
        { name: 'Push-ups', detail: '4 × 20 reps' },
        { name: 'Bodyweight Squats', detail: '4 × 25 reps' },
        { name: 'Plank', detail: '3 × 75 sec' },
        { name: 'Bicycle Crunches', detail: '3 × 25 reps' },
        { name: 'Glute Bridges', detail: '3 × 20 reps' },
        { name: 'Russian Twists', detail: '3 × 25 reps' },
        { name: 'Cool down stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'day6', num: '06', name: 'SATURDAY — CORE FOCUS + SKIPPING', type: 'Belly Targeting · Endurance',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Core Intensive', exercises: [
        { name: 'Skipping warm-up', detail: '5 min' },
        { name: 'Plank', detail: '4 × 75 sec' },
        { name: 'Side Plank (each side)', detail: '3 × 45 sec' },
        { name: 'Leg Raises', detail: '4 × 15 reps' },
        { name: 'Bicycle Crunches', detail: '4 × 25 reps' },
        { name: 'V-ups', detail: '3 × 12 reps' },
        { name: 'Hollow Body Hold', detail: '3 × 30 sec' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Skipping Long Session', exercises: [
        { name: 'Skipping — Steady pace', detail: '15 min' },
        { name: 'Skipping — Sprint intervals', detail: '5 × 60 sec' },
        { name: 'Shadow Boxing', detail: '3 × 3 min' },
        { name: 'Jumping Jacks', detail: '3 × 60 sec' },
        { name: 'Stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'day7', num: '07', name: 'SUNDAY — FULL REST', type: 'Recovery · Recharge',
    tags: ['rest'],
    sessions: [
      { type: 'morning', variant: 'rest', icon: '🧘', title: 'Full Rest Day — Body Recovery', exercises: [
        { name: 'Sleep 8+ hours — non-negotiable', detail: 'Essential' },
        { name: 'Light body stretching', detail: '15 min' },
        { name: 'Pranayama / Deep breathing', detail: '10 min' },
        { name: 'Plan meals for next week', detail: '5 min' },
        { name: 'Drink 3L+ water', detail: 'All day' },
      ]},
    ],
  },
]

export const gymDays = [
  {
    id: 'gday1', num: '01', name: 'MONDAY — HIIT + CORE', type: 'High Intensity · Full Burn Day',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Cardio Machine HIIT', exercises: [
        { name: 'Warm-up: Treadmill incline walk', detail: '5 min' },
        { name: 'Treadmill Sprints', detail: '4 × 2 min' },
        { name: 'Battle Ropes', detail: '4 × 30 sec' },
        { name: 'Rowing Machine Intervals', detail: '4 × 500m' },
        { name: 'Assault Bike Sprints', detail: '4 × 45 sec' },
        { name: 'Box Jumps', detail: '4 × 12 reps' },
        { name: 'Treadmill Cool down', detail: '3 min slow' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Cable & Core Machines', exercises: [
        { name: 'Cable Crunches', detail: '3 × 20 reps' },
        { name: 'Hanging Leg Raises', detail: '3 × 15 reps' },
        { name: 'Ab Wheel Rollout', detail: '3 × 12 reps' },
        { name: 'Weighted Russian Twists', detail: '3 × 20 reps' },
        { name: 'Decline Bench Sit-ups', detail: '3 × 15 reps' },
        { name: 'Cable Woodchoppers', detail: '3 × 12 each' },
        { name: 'Stretching / Cool down', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'gday2', num: '02', name: 'TUESDAY — STRENGTH + CARDIO MACHINES', type: 'Muscle Building · Fat Burn',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Upper Body Strength', exercises: [
        { name: 'Warm-up: Rowing Machine', detail: '5 min' },
        { name: 'Barbell Bench Press', detail: '4 × 10 reps' },
        { name: 'Incline Dumbbell Press', detail: '3 × 12 reps' },
        { name: 'Lat Pulldown', detail: '3 × 12 reps' },
        { name: 'Seated Cable Row', detail: '3 × 12 reps' },
        { name: 'Dumbbell Shoulder Press', detail: '3 × 12 reps' },
        { name: 'Tricep Rope Pushdown', detail: '3 × 15 reps' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Cardio Machine Intervals', exercises: [
        { name: 'Assault Bike — Normal pace', detail: '3 min' },
        { name: 'Rowing Machine Intervals', detail: '5 × 90 sec' },
        { name: 'Battle Ropes', detail: '3 × 60 sec' },
        { name: 'Treadmill Shadow-box Pace', detail: '4 × 2 min' },
        { name: 'Jumping Jacks', detail: '3 × 50 reps' },
        { name: 'Cool down stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'gday3', num: '03', name: 'WEDNESDAY — LOWER BODY + HIIT', type: 'Legs & Glutes · Metabolic Boost',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Lower Body Strength', exercises: [
        { name: 'Stationary Bike warm-up', detail: '5 min' },
        { name: 'Barbell Back Squats', detail: '4 × 10 reps' },
        { name: 'Walking Lunges (Dumbbells)', detail: '3 × 15 each leg' },
        { name: 'Romanian Deadlifts', detail: '4 × 12 reps' },
        { name: 'Leg Press Machine', detail: '3 × 15 reps' },
        { name: 'Leg Curl Machine', detail: '3 × 15 reps' },
        { name: 'Standing Calf Raise Machine', detail: '3 × 20 reps' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — HIIT Circuit', exercises: [
        { name: 'Treadmill Sprints', detail: '5 × 2 min' },
        { name: 'Kettlebell Swings', detail: '4 × 20 reps' },
        { name: 'Battle Ropes', detail: '4 × 40 sec' },
        { name: 'Rowing Machine Sprint', detail: '4 × 250m' },
        { name: 'Cool down + Stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'gday4', num: '04', name: 'THURSDAY — ACTIVE RECOVERY', type: 'Rest Day · Light Movement',
    tags: ['rest'],
    sessions: [
      { type: 'morning', variant: 'rest', icon: '☀️', title: 'Morning — 6:00 AM (30 min) — Mobility & Foam Rolling', exercises: [
        { name: 'Foam Rolling — full body', detail: '10 min' },
        { name: 'Stationary Bike — easy spin', detail: '10 min' },
        { name: 'Hip Flexor Stretch', detail: '2 min each' },
        { name: 'Shoulder Mobility Drills', detail: '5 min' },
        { name: 'Deep breathing / Anulom Vilom', detail: '5 min' },
      ]},
      { type: 'evening', variant: 'rest', icon: '🌙', title: 'Evening — Light Treadmill Walk + Rest', exercises: [
        { name: 'Treadmill walk (flat, easy pace)', detail: '20–30 min' },
        { name: 'Full body stretch', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'gday5', num: '05', name: 'FRIDAY — MAX BURN DAY', type: 'Full Body · Peak Intensity',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Tabata on Machines', exercises: [
        { name: 'Rowing Machine — 10 min continuous', detail: '10 min' },
        { name: 'Tabata: Assault Bike (20s on/10s off)', detail: '8 rounds' },
        { name: 'Tabata: Battle Ropes', detail: '8 rounds' },
        { name: 'Tabata: Box Jumps', detail: '8 rounds' },
        { name: 'Treadmill Finisher Sprint', detail: '5 min fast' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Full Body Strength', exercises: [
        { name: 'Barbell Deadlifts', detail: '4 × 10 reps' },
        { name: 'Barbell Bench Press', detail: '4 × 10 reps' },
        { name: 'Barbell Back Squats', detail: '4 × 10 reps' },
        { name: 'Assisted Pull-up Machine', detail: '3 × 10 reps' },
        { name: 'Dumbbell Rows', detail: '3 × 12 each' },
        { name: 'Cable Crunches', detail: '3 × 20 reps' },
        { name: 'Cool down stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'gday6', num: '06', name: 'SATURDAY — CORE FOCUS + CARDIO', type: 'Belly Targeting · Endurance',
    tags: ['morning', 'evening'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Core Machine Intensive', exercises: [
        { name: "Captain's Chair Leg Raises", detail: '4 × 15 reps' },
        { name: 'Cable Crunches', detail: '4 × 20 reps' },
        { name: 'Ab Wheel Rollout', detail: '3 × 12 reps' },
        { name: 'Weighted Plank (plate on back)', detail: '3 × 45 sec' },
        { name: 'Hanging Windshield Wipers', detail: '3 × 10 each' },
        { name: 'Decline Bench Sit-ups', detail: '3 × 20 reps' },
        { name: 'Side Plank (each side)', detail: '3 × 45 sec' },
      ]},
      { type: 'evening', icon: '🌙', title: 'Evening — 5:30 PM (60 min) — Cardio Machine Long Session', exercises: [
        { name: 'Rowing Machine — Steady pace', detail: '15 min' },
        { name: 'Treadmill Sprint Intervals', detail: '5 × 60 sec' },
        { name: 'Assault Bike — Shadow pace', detail: '3 × 3 min' },
        { name: 'Jumping Jacks', detail: '3 × 60 sec' },
        { name: 'Stretching', detail: '10 min' },
      ]},
    ],
  },
  {
    id: 'gday7', num: '07', name: 'SUNDAY — FULL REST', type: 'Recovery · Recharge',
    tags: ['rest'],
    sessions: [
      { type: 'morning', variant: 'rest', icon: '🧘', title: 'Full Rest Day — Body Recovery', exercises: [
        { name: 'Sleep 8+ hours — non-negotiable', detail: 'Essential' },
        { name: 'Light body stretching', detail: '15 min' },
        { name: 'Pranayama / Deep breathing', detail: '10 min' },
        { name: 'Plan meals for next week', detail: '5 min' },
        { name: 'Drink 3L+ water', detail: 'All day' },
      ]},
    ],
  },
]

export const meals = [
  { time: '5:30 AM · Pre-Workout', title: 'Wake Up Fuel', items: [
    'Warm water + juice of 1 lemon',
    '1 banana OR 4–5 soaked almonds',
    'Optional: black coffee (no sugar)',
  ]},
  { time: '7:30 AM · Post-Workout', title: 'Breakfast', items: [
    '3 egg whites + 2 whole eggs (scrambled/boiled) OR',
    'Poha with veggies + 1 boiled egg',
    '1 glass of milk (low fat)',
    '1 fruit (apple / guava / papaya)',
  ]},
  { time: '10:30 AM · Mid-Morning', title: 'Snack 1', items: [
    '1 fruit (seasonal)',
    'Handful of roasted chana OR mixed nuts',
    'Coconut water (optional, great hydration)',
  ]},
  { time: '1:00 PM · Afternoon', title: 'Lunch', items: [
    '2 rotis (wheat/multigrain) + dal + sabzi',
    '1 bowl curd / raita',
    'Big salad: cucumber, tomato, onion, carrots',
    'OR brown rice + rajma/chhole + salad',
  ]},
  { time: '4:00 PM · Pre-Evening Workout', title: 'Snack 2', items: [
    'Sprouts chaat (moong/chana) OR',
    'Roasted chana + buttermilk',
    '1 fruit OR handful of makhana',
  ]},
  { time: '7:30 PM · Post-Evening Workout', title: 'Dinner (Light)', items: [
    '1–2 rotis + sabzi OR moong dal khichdi',
    'Vegetable soup / dal soup',
    '1 bowl curd',
    'Must eat before 8:30 PM',
  ]},
  { time: '9:30 PM · Bedtime', title: 'Night Drink', items: [
    'Warm turmeric milk (haldi doodh)',
    'OR warm water with jeera (cumin)',
    'No food after this',
  ]},
  { time: 'All Day', title: 'Hydration', items: [
    '3–4 litres water daily',
    'Jeera water (cumin water) — great for belly fat',
    'Green tea (1–2 cups, no sugar)',
    'No packaged juices / cold drinks',
  ]},
]

export const avoidItems = [
  'Cold drinks / soda', 'Packaged juices', 'Biscuits / namkeen', 'Maida products',
  'Samosa / puri', 'Alcohol', 'White bread', 'Eating after 9 PM',
  'Skipping meals', 'Excess sugar / sweets', 'Fried snacks', 'Instant noodles',
]

export const tips = [
  { icon: '⏰', title: 'Morning Fasted Skipping', text: 'Skipping on an empty stomach (only lemon water before) maximizes fat oxidation. Your body directly burns stored fat for fuel. This is a major belly fat advantage.', highlight: '+ 20% more fat burn vs fed state' },
  { icon: '😴', title: 'Sleep Before Midnight', text: 'At 25, growth hormone peaks between 11 PM–1 AM during deep sleep. This hormone directly burns belly fat and builds muscle. Poor sleep = high cortisol = belly fat storage.', highlight: 'Target: 7–8 hrs, sleep by 10:30 PM' },
  { icon: '💧', title: '3L Water Daily', text: 'Water reduces bloating (which looks like belly fat), suppresses appetite, boosts metabolism by 24–30% for 1–1.5 hrs after drinking, and helps kidneys flush out fat metabolism byproducts.', highlight: 'Drink 500ml first thing after waking' },
  { icon: '🧘', title: '5 Min Daily Breathing', text: 'Cortisol (stress hormone) is the #1 cause of belly fat at 25. Deep breathing (Anulom Vilom or box breathing) lowers cortisol significantly. Do it before sleep for best results.', highlight: 'Lowers cortisol by up to 25%' },
  { icon: '🥩', title: 'Protein is King', text: 'Protein keeps you full, burns 25–30% calories during digestion itself, and preserves muscle while you lose fat. Aim for 1.2–1.5g protein per kg of body weight daily.', highlight: 'Eggs, dal, paneer, curd, chicken' },
  { icon: '📱', title: 'No Phone Before Bed', text: 'Blue light from screens suppresses melatonin (sleep hormone) by 50%. Poor melatonin = poor sleep = more cortisol = more belly fat. Stop screens 30 min before bed.', highlight: 'Read a book or stretch instead' },
  { icon: '🦘', title: 'Skipping Technique', text: 'Land on balls of your feet (not flat foot) to protect knees. Keep elbows close to body. Wrists do the rope rotation, not shoulders. Skip on a mat or grass — never bare concrete.', highlight: 'Start 10 min → build to 20–30 min' },
  { icon: '📅', title: 'Consistency Over Intensity', text: "4–5 moderate sessions/week done consistently for 8 weeks will outperform 7-day intense weeks followed by a burnout break. The secret is showing up — not the perfect workout.", highlight: "Miss 1 day? Don't miss 2" },
]

export const weekTrackerDays = [
  { day: 'Mon', icon: '💪', label: 'HIIT' },
  { day: 'Tue', icon: '🏋️', label: 'Strength' },
  { day: 'Wed', icon: '🦵', label: 'Lower' },
  { day: 'Thu', icon: '🧘', label: 'Rest' },
  { day: 'Fri', icon: '🔥', label: 'Max Burn' },
  { day: 'Sat', icon: '⭕', label: 'Core' },
  { day: 'Sun', icon: '💤', label: 'Full Rest' },
]

export const timeline = [
  { week: 'Week 1–2', active: true, text: 'Bloating reduces noticeably. Feel lighter and more energetic. Clothes start feeling slightly looser around the waist. Metabolism warming up.' },
  { week: 'Week 3–4', text: 'Visible reduction in water weight. Belt needs tightening by 1 notch. Stamina significantly improves — skipping becomes easier. Core definition starts forming.' },
  { week: 'Week 5–6', text: 'Real fat loss becomes visible. Belly noticeably flatter. Friends and family start noticing. Energy levels are high. Sleep quality improved.' },
  { week: 'Week 7–8', text: 'Significant transformation. Abs becoming visible if diet is consistent. Strong endurance. Can skip 15–20 min continuously. Confidence peaks.' },
  { week: 'Week 10–12', text: 'Body recomposition complete. Lean physique with visible core. Increase workout intensity — add weighted backpack for squats and push-ups.' },
]

export const progression = [
  { week: 'Week 1–2', title: 'Foundation', items: [
    'Learn all exercises with correct form',
    'Skipping: 3 × 1 min with 30 sec breaks',
    '60 sec rest between sets',
    'Focus on completing all sessions',
  ]},
  { week: 'Week 3–4', title: 'Build Up', items: [
    'Reduce rest to 45 sec between sets',
    'Skipping: 5 × 90 sec continuous',
    'Add 2–3 reps to each exercise',
    'Add 1 extra round to HIIT',
  ]},
  { week: 'Week 5–6', title: 'Intensity Up', items: [
    'Reduce rest to 30 sec between sets',
    'Skipping: 3 × 3 min continuous',
    'Add weighted backpack for squats',
    'Plank target: 90 sec',
  ]},
  { week: 'Week 7–8', title: 'Peak Mode', items: [
    'Skipping: 10 min continuous',
    'Full intensity — minimal rest',
    'Add plyometric variations',
    'Measure belly and compare Week 1',
  ]},
]

export const themes = [
  { id: 'dark', name: 'Dark', sub: 'Fire orange · Night', bg: '#0a0a0a', accent: '#ff4d00' },
  { id: 'light', name: 'Light', sub: 'Warm paper · Day', bg: '#f5f3ee', accent: '#e03400' },
  { id: 'ocean', name: 'Ocean', sub: 'Electric blue · Deep', bg: '#050d1a', accent: '#00b4ff' },
  { id: 'forest', name: 'Forest', sub: 'Neon green · Jungle', bg: '#080f08', accent: '#4cdd6e' },
  { id: 'sunset', name: 'Sunset', sub: 'Coral red · Dusk', bg: '#12080a', accent: '#ff6b6b' },
]
