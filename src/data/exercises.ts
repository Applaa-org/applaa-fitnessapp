export interface Exercise {
  id: number;
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'balance';
  muscleGroups: string[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  tips: string[];
  duration?: string;
  reps?: string;
  sets?: string;
  calories?: number;
  image: string;
}

export const exercises: Exercise[] = [
  {
    id: 1,
    name: "Push-ups",
    category: "strength",
    muscleGroups: ["Chest", "Shoulders", "Triceps"],
    equipment: ["None"],
    difficulty: "beginner",
    instructions: [
      "Start in a plank position with hands slightly wider than shoulders",
      "Lower your body until chest nearly touches the floor",
      "Push back up to starting position",
      "Keep your body in a straight line throughout"
    ],
    tips: [
      "Engage your core to prevent back sagging",
      "Breathe out on the way up, in on the way down"
    ],
    reps: "10-15",
    sets: "3-4",
    calories: 50,
    image: "https://picsum.photos/400/300?random=1"
  },
  {
    id: 2,
    name: "Running",
    category: "cardio",
    muscleGroups: ["Legs", "Core", "Cardiovascular"],
    equipment: ["Running shoes"],
    difficulty: "beginner",
    instructions: [
      "Start with a 5-minute warm-up walk",
      "Gradually increase pace to comfortable jogging",
      "Maintain steady breathing rhythm",
      "Cool down with 5-minute walk"
    ],
    tips: [
      "Land mid-foot rather than heel striking",
      "Keep arms relaxed and swing naturally"
    ],
    duration: "20-30 minutes",
    calories: 200,
    image: "https://picsum.photos/400/300?random=2"
  },
  {
    id: 3,
    name: "Squats",
    category: "strength",
    muscleGroups: ["Quadriceps", "Glutes", "Hamstrings"],
    equipment: ["None"],
    difficulty: "beginner",
    instructions: [
      "Stand with feet shoulder-width apart",
      "Lower hips back and down as if sitting in a chair",
      "Keep chest up and knees behind toes",
      "Return to starting position"
    ],
    tips: [
      "Keep weight in heels",
      "Go as low as comfortable while maintaining form"
    ],
    reps: "12-15",
    sets: "3-4",
    calories: 45,
    image: "https://picsum.photos/400/300?random=3"
  },
  {
    id: 4,
    name: "Jumping Jacks",
    category: "cardio",
    muscleGroups: ["Full Body", "Cardiovascular"],
    equipment: ["None"],
    difficulty: "beginner",
    instructions: [
      "Start standing with feet together, arms at sides",
      "Jump feet apart while raising arms overhead",
      "Jump back to starting position",
      "Maintain steady rhythm"
    ],
    tips: [
      "Land softly on balls of feet",
      "Keep core engaged throughout"
    ],
    duration: "30-60 seconds",
    reps: "20-30",
    sets: "3-4",
    calories: 60,
    image: "https://picsum.photos/400/300?random=4"
  },
  {
    id: 5,
    name: "Plank",
    category: "strength",
    muscleGroups: ["Core", "Shoulders", "Back"],
    equipment: ["None"],
    difficulty: "intermediate",
    instructions: [
      "Place forearms on ground with elbows under shoulders",
      "Extend legs back, resting on toes",
      "Keep body in straight line from head to heels",
      "Hold position without letting hips sag"
    ],
    tips: [
      "Engage core and glutes",
      "Breathe normally throughout"
    ],
    duration: "30-60 seconds",
    sets: "3-4",
    calories: 30,
    image: "https://picsum.photos/400/300?random=5"
  },
  {
    id: 6,
    name: "Burpees",
    category: "cardio",
    muscleGroups: ["Full Body", "Cardiovascular"],
    equipment: ["None"],
    difficulty: "advanced",
    instructions: [
      "Start in standing position",
      "Drop to squat position and place hands on ground",
      "Jump feet back to plank position",
      "Do a push-up, jump feet back to squat",
      "Jump up with arms overhead"
    ],
    tips: [
      "Keep movements fluid but controlled",
      "Modify by stepping back instead of jumping"
    ],
    reps: "8-12",
    sets: "3-4",
    calories: 100,
    image: "https://picsum.photos/400/300?random=6"
  },
  {
    id: 7,
    name: "Lunges",
    category: "strength",
    muscleGroups: ["Quadriceps", "Glutes", "Hamstrings"],
    equipment: ["None"],
    difficulty: "beginner",
    instructions: [
      "Step forward with one leg",
      "Lower hips until both knees are bent at 90 degrees",
      "Push off front foot to return to start",
      "Alternate legs or complete all reps on one side"
    ],
    tips: [
      "Keep front knee behind toes",
      "Maintain upright posture"
    ],
    reps: "10-12 per leg",
    sets: "3-4",
    calories: 40,
    image: "https://picsum.photos/400/300?random=7"
  },
  {
    id: 8,
    name: "Mountain Climbers",
    category: "cardio",
    muscleGroups: ["Core", "Shoulders", "Cardiovascular"],
    equipment: ["None"],
    difficulty: "intermediate",
    instructions: [
      "Start in plank position",
      "Bring one knee toward chest",
      "Quickly switch legs in running motion",
      "Keep hips level and core engaged"
    ],
    tips: [
      "Maintain steady breathing",
      "Keep movements quick but controlled"
    ],
    duration: "30-45 seconds",
    sets: "3-4",
    calories: 70,
    image: "https://picsum.photos/400/300?random=8"
  }
];

export const categories = [
  { id: 'strength', name: 'Strength Training', icon: '💪', color: 'bg-red-500' },
  { id: 'cardio', name: 'Cardio', icon: '🏃', color: 'bg-blue-500' },
  { id: 'flexibility', name: 'Flexibility', icon: '🧘', color: 'bg-green-500' },
  { id: 'balance', name: 'Balance', icon: '⚖️', color: 'bg-purple-500' }
];

export const workouts = [
  {
    id: 1,
    name: "Full Body Beginner",
    duration: "30 minutes",
    difficulty: "beginner",
    exercises: [1, 3, 7, 4, 5],
    description: "Perfect for beginners starting their fitness journey"
  },
  {
    id: 2,
    name: "Cardio Blast",
    duration: "20 minutes",
    difficulty: "intermediate",
    exercises: [2, 4, 8, 6],
    description: "High-intensity cardio workout to boost endurance"
  },
  {
    id: 3,
    name: "Strength Builder",
    duration: "45 minutes",
    difficulty: "intermediate",
    exercises: [1, 3, 7, 5],
    description: "Build muscle and increase strength with targeted exercises"
  }
];