export interface LearnerProfile {
  archetypeCode: string;
  archetypeName: string;
  description: string;
  motivationalStatement: string;
  iconKey: string;
  learningPace: string;
  weeklyTargetMinutes: number;
  scoreMap: {
    [key: string]: number;
  };
}

export interface LearnerArchetypeProfile {
  isOnboardingCompleted: boolean;
  archetypeCode: string;
  archetypeName: string;
  shortDescription: string;
  motivationalStatement: string;
  iconKey: string;
  scoreMap: {
    [key: string]: number;
  };
  paceModel: string;
  weeklyTargetMinutes: number;
  completedAt: string;
}
