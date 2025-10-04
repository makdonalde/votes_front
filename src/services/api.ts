import type { Idea, Response, VoteResponse } from "../types";
const API_BASE_URL = "http://localhost:3000";

class ApiService {
  async getIdeas(): Promise<Response<Idea[]>> {
    const response = await fetch(`${API_BASE_URL}/idea`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ideas: ${response.statusText}`);
    }
    return response.json();
  }

  async voteForIdea(ideaId: number): Promise<VoteResponse> {
    const response = await fetch(`${API_BASE_URL}/votes/${ideaId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.json();
  }
}

export const apiService = new ApiService();
