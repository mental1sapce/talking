
export interface User {
  id: string;
  nickname: string;
  avatarSeed: string;
  joinedAt: number;
}

export interface Post {
  id: string;
  userId: string;
  userNickname: string;
  avatarSeed: string;
  content: string;
  timestamp: number;
  category: string;
  likes: number;
  tags: string[];
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userNickname: string;
  content: string;
  timestamp: number;
}

export enum MentalHealthCategory {
  ANXIETY = 'Anxiety',
  STRESS = 'Stress',
  DAYDREAMING = 'Maladaptive Daydreaming',
  FEAR = 'Fear',
  SOCIAL_PRESSURE = 'Social Pressure',
  HYPERTENSION = 'Hypertension',
  OTHER = 'Other'
}
