export interface Response<T> {
  success: boolean;
  data: T;
}

export interface Idea {
  id: number;
  title: string;
  description: string;
  votesCount: number;
  createdAt: string;
  isVoted: boolean;
}

export interface VoteResponse {
  success: boolean;
  data?: Idea;
  status?: number;
  message?: string;
}
