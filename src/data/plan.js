export const stats = [
  { num: '1H', label: 'Daily Training' },
  { num: '5', label: 'Workout Days' },
  { num: '~350', label: 'Cal/Day Burn' },
  { num: '8W', label: 'Visible Results' },
]

export const setupCopy = {
  home: { badge: '25Y · Male · Home Workout', sub: '1 session/day · No gym · Skipping + Bodyweight · Indian diet' },
  gym: { badge: '25Y · Male · Gym Workout', sub: '1 session/day · Dumbbells Only · Push/Pull/Legs · Indian diet' },
}

export const days = [
  {
    id: 'day1', num: '01', name: 'MONDAY — HIIT + CORE', type: 'High Intensity · Full Burn Day',
    tags: ['morning'],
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
    ],
  },
  {
    id: 'day2', num: '02', name: 'TUESDAY — STRENGTH + SKIPPING', type: 'Muscle Building · Fat Burn',
    tags: ['morning'],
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
    ],
  },
  {
    id: 'day3', num: '03', name: 'WEDNESDAY — LOWER BODY + HIIT', type: 'Legs & Glutes · Metabolic Boost',
    tags: ['morning'],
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
    ],
  },
  {
    id: 'day5', num: '05', name: 'FRIDAY — MAX BURN DAY', type: 'Full Body · Peak Intensity',
    tags: ['morning'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Tabata + Skipping', exercises: [
        { name: 'Skipping — 10 min continuous', detail: '10 min' },
        { name: 'Tabata: Burpees (20s on/10s off)', detail: '8 rounds' },
        { name: 'Tabata: Mountain Climbers', detail: '8 rounds' },
        { name: 'Tabata: Jump Squats', detail: '8 rounds' },
        { name: 'Skipping — Finisher', detail: '5 min fast' },
      ]},
    ],
  },
  {
    id: 'day6', num: '06', name: 'SATURDAY — CORE FOCUS + SKIPPING', type: 'Belly Targeting · Endurance',
    tags: ['morning'],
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
    id: 'gday1', num: '01', name: 'MONDAY — HIIT + CORE', type: 'Dumbbell HIIT · Fat Burn',
    tags: ['morning'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Dumbbell HIIT + Core', exercises: [
        { name: 'Warm-up: Jumping Jacks', detail: '5 min', video: 'BNbF52zYRIM' },
        { name: 'Dumbbell Thrusters', detail: '4 × 12 reps', video: 'Fml7g2qnsBw' },
        { name: 'Dumbbell Swings', detail: '4 × 20 reps', video: 'uB-fq0HqGK0' },
        { name: 'Renegade Rows (Dumbbells)', detail: '4 × 10 each', video: 'bkrr2As9cmc' },
        { name: 'Mountain Climbers', detail: '4 × 40 sec', video: 'hq_0YlyfqGM' },
        { name: 'Plank Hold', detail: '3 × 45 sec', video: 'mwlp75MS6Rg' },
        { name: 'Cool down stretching', detail: '5 min', video: 'gfzC9XMEypg' },
      ]},
    ],
  },
  {
    id: 'gday2', num: '02', name: 'TUESDAY — PUSH DAY', type: 'Chest · Shoulders · Triceps',
    tags: ['morning'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Dumbbell Push Day', exercises: [
        { name: 'Warm-up: Arm Circles + Push-ups', detail: '5 min', video: 's1X8e4JFdbE' },
        { name: 'Dumbbell Floor Press', detail: '4 × 12 reps', video: 'T0Y3OBF1bNI' },
        { name: 'Dumbbell Shoulder Press', detail: '3 × 12 reps', video: '0FuzhFsGgSI' },
        { name: 'Push-ups', detail: '3 × 15 reps', video: 's1X8e4JFdbE' },
        { name: 'Dumbbell Lateral Raises', detail: '3 × 15 reps', video: 'Y29xKcze8Ik' },
        { name: 'Dumbbell Triceps Kickbacks', detail: '3 × 12 each', video: 'uZae55Pfw9s' },
        { name: 'Dumbbell Overhead Triceps Extension', detail: '3 × 12 reps', video: 'IJ6J7EKprsc' },
      ]},
    ],
  },
  {
    id: 'gday3', num: '03', name: 'WEDNESDAY — LEG DAY', type: 'Legs & Glutes · Dumbbell',
    tags: ['morning'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Dumbbell Leg Day', exercises: [
        { name: 'Warm-up: Bodyweight Squats', detail: '5 min', video: 'ZLJBfYF_oO0' },
        { name: 'Dumbbell Goblet Squats', detail: '4 × 15 reps', video: 'TAlWMe7wG4A' },
        { name: 'Dumbbell Walking Lunges', detail: '3 × 12 each leg', video: 'I34ysEkPK7w' },
        { name: 'Dumbbell Romanian Deadlifts', detail: '4 × 12 reps', video: '3USggQXRw_U' },
        { name: 'Dumbbell Step-ups', detail: '3 × 12 each leg', video: '9ZknEYboBOQ' },
        { name: 'Dumbbell Calf Raises', detail: '3 × 20 reps', video: 'SRUtMJ0tE2A' },
      ]},
    ],
  },
  {
    id: 'gday4', num: '04', name: 'THURSDAY — ACTIVE RECOVERY', type: 'Rest Day · Light Movement',
    tags: ['rest'],
    sessions: [
      { type: 'morning', variant: 'rest', icon: '☀️', title: 'Morning — 6:00 AM (30 min) — Mobility & Light Walk', exercises: [
        { name: 'Foam Rolling / Stretching — full body', detail: '10 min', video: 'Oz4xHEgMaLY' },
        { name: 'Brisk Walk', detail: '15 min' },
        { name: 'Hip Flexor Stretch', detail: '2 min each', video: '0AM2xTpgvSk' },
        { name: 'Shoulder Mobility Drills', detail: '5 min', video: 'QPjIbr_sSCk' },
        { name: 'Deep breathing / Anulom Vilom', detail: '5 min', video: 'yAiL1X8IxnA' },
      ]},
    ],
  },
  {
    id: 'gday5', num: '05', name: 'FRIDAY — PULL + FULL BODY', type: 'Back · Full Body · Max Burn',
    tags: ['morning'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Dumbbell Pull + Full Body', exercises: [
        { name: 'Warm-up: Jumping Jacks', detail: '5 min', video: 'BNbF52zYRIM' },
        { name: 'Dumbbell Bent-over Rows', detail: '4 × 12 reps', video: '8yqWpLd_b6Y' },
        { name: 'Dumbbell Deadlifts', detail: '4 × 10 reps', video: 'tGdX4lKejsQ' },
        { name: 'Renegade Rows (Dumbbells)', detail: '3 × 10 each', video: 'bkrr2As9cmc' },
        { name: 'Push-ups', detail: '3 × 15 reps', video: 's1X8e4JFdbE' },
        { name: 'Dumbbell Squat to Press', detail: '3 × 12 reps', video: '3NdKVTUcS34' },
        { name: 'Cool down stretching', detail: '5 min', video: 'gfzC9XMEypg' },
      ]},
    ],
  },
  {
    id: 'gday6', num: '06', name: 'SATURDAY — CORE FOCUS + CARDIO', type: 'Belly Targeting · Endurance',
    tags: ['morning'],
    sessions: [
      { type: 'morning', icon: '☀️', title: 'Morning — 6:00 AM (60 min) — Core + Cardio', exercises: [
        { name: 'Plank', detail: '4 × 60 sec', video: 'mwlp75MS6Rg' },
        { name: 'Side Plank (each side)', detail: '3 × 45 sec', video: '44ND4bOB-T0' },
        { name: 'Dumbbell Russian Twists', detail: '4 × 20 reps', video: 'TfTUk2AjV7g' },
        { name: 'Leg Raises', detail: '4 × 15 reps', video: 'pqxpGoqm73Q' },
        { name: 'Bicycle Crunches', detail: '4 × 25 reps', video: 'W0iiU4xTNu0' },
        { name: 'Jump Rope / Jog on Spot', detail: '10 min', video: 'nXx2Vyp6opc' },
        { name: 'Stretching', detail: '5 min', video: 'gfzC9XMEypg' },
      ]},
    ],
  },
  {
    id: 'gday7', num: '07', name: 'SUNDAY — FULL REST', type: 'Recovery · Recharge',
    tags: ['rest'],
    sessions: [
      { type: 'morning', variant: 'rest', icon: '🧘', title: 'Full Rest Day — Body Recovery', exercises: [
        { name: 'Sleep 8+ hours — non-negotiable', detail: 'Essential' },
        { name: 'Light body stretching', detail: '15 min', video: 'gfzC9XMEypg' },
        { name: 'Pranayama / Deep breathing', detail: '10 min', video: 'yAiL1X8IxnA' },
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
  { time: '4:00 PM · Afternoon', title: 'Snack 2', items: [
    'Sprouts chaat (moong/chana) OR',
    'Roasted chana + buttermilk',
    '1 fruit OR handful of makhana',
  ]},
  { time: '7:30 PM · Evening', title: 'Dinner (Light)', items: [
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
