import type { Idea } from "../types";

export const IdeaVoteStats = ({ ideas }: { ideas: Idea[] }) => {
  return (
    <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="card p-4 text-center">
        <div className="text-2xl font-bold text-primary-600">
          {ideas.length}
        </div>
        <div className="text-gray-600">Total ideas</div>
      </div>
      <div className="card p-4 text-center">
        <div className="text-2xl font-bold text-green-600">
          {ideas.filter((idea) => idea.isVoted).length}
        </div>
        <div className="text-gray-600">You voted</div>
      </div>
    </div>
  );
};
