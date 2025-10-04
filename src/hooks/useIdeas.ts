import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import type { Idea } from "../types";

export const useIdeas = () => {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIdeas = async () => {
    try {
      setLoading(true);
      setError(null);
      const ideasResponse = await apiService.getIdeas();
      setIdeas(ideasResponse.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch ideas");
    } finally {
      setLoading(false);
    }
  };

  const voteForIdea = async (ideaId: number) => {
    const result = await apiService.voteForIdea(ideaId);

    if (!result.success) return { success: false, message: result.message };
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId ? { ...result.data!, isVoted: true } : idea
      )
    );
    return { success: true, data: result.data! };
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  return { ideas, loading, error, voteForIdea, refetch: fetchIdeas };
};
