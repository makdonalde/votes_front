import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { useIdeas } from "../hooks/useIdeas";
import { IdeaList } from "./IdeaList";
import { ListHeader } from "./ListHeader";
import { LoadingSpinner } from "./LoadingSpinner";
import { IdeaVoteStats } from "./IdeaVoteStats";

export const Ideas = () => {
  const { ideas, loading, error, voteForIdea, refetch } = useIdeas();
  const [votingId, setVotingId] = useState<number | null>(null);
  const [voteError, setVoteError] = useState<string | null>(null);

  const handleVote = async (ideaId: number) => {
    setVotingId(ideaId);
    setVoteError(null);

    const result = await voteForIdea(ideaId);

    if (!result.success) {
      setVoteError(result.message || "Не удалось проголосовать");
    }

    setVotingId(null);
  };
  return (
    <>
      {voteError && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700">{voteError}</p>
          <button
            onClick={() => setVoteError(null)}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            ×
          </button>
        </div>
      )}

      <IdeaVoteStats ideas={ideas} />
      <ListHeader loading={loading} refetch={refetch} />
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="card p-8 text-center">
          <ExclamationTriangleIcon className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Error loading
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button onClick={refetch} className="btn-primary">
            Try again
          </button>
        </div>
      ) : (
        <IdeaList ideas={ideas} onVote={handleVote} votingId={votingId} />
      )}
    </>
  );
};
