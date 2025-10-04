import { HeartIcon, CheckBadgeIcon } from "@heroicons/react/24/solid";
import type { Idea } from "../types";

interface IdeaCardProps {
  idea: Idea;
  onVote: (ideaId: number) => Promise<void>;
  isVoting: boolean;
}

const getButtonClasses = (idea: Idea, isVoting: boolean) => {
  const baseClasses = `
    flex items-center gap-2 font-medium py-3 px-5 rounded-xl 
    transition-all duration-300 ease-out border-2
    focus:outline-none focus:ring-4 focus:ring-green-200
    active:scale-95
    disabled:transform-none disabled:hover:translate-y-0
  `;

  if (idea.isVoted) {
    return `${baseClasses} 
            border-gray-200 bg-gray-100 text-gray-400 
            cursor-not-allowed`;
  }

  const votingClasses = isVoting ? "opacity-60 cursor-not-allowed" : "";

  return `${baseClasses} 
          border-green-500 bg-green-500 hover:bg-green-600 
          hover:border-green-600 text-white cursor-pointer 
          shadow-sm hover:shadow-lg transform hover:-translate-y-0.5
          ${votingClasses}`;
};

export const IdeaCard = ({ idea, onVote, isVoting }: IdeaCardProps) => {
  const handleVote = async () => {
    if (!idea.isVoted && !isVoting) {
      await onVote(idea.id);
    }
  };

  return (
    <div className="card p-6">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          {idea.title}
          {idea.isVoted && (
            <CheckBadgeIcon className="h-5 w-5 text-green-500" />
          )}
        </h3>
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full">
          <HeartIcon className="h-4 w-4 text-red-500" />
          <span className="font-semibold text-gray-700">{idea.votesCount}</span>
        </div>
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed">{idea.description}</p>

      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">
          {new Date(idea.createdAt).toLocaleDateString()}
        </span>

        <button
          onClick={handleVote}
          disabled={idea.isVoted}
          className={getButtonClasses(idea, isVoting)}
        >
          Vote
        </button>
      </div>
    </div>
  );
};
