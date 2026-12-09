export interface Workout {
    workoutName: string;
    reps: number;
    sets: number;
    restTime: number;
    estimatedDuration: number;
}

export interface Location {
    name: string;
    coordinates: [number, number];
}

export interface WorkoutSession {
    sessionDate: string;
    location: Location;
    fatigueLevel: number;
}

export interface WorkoutEntry {
    workout: Workout;
    actualReps: number;
    actualSets: number;
    averageActualRestTime: number;
    actualDuration: number;
    workoutSession: WorkoutSession;
}