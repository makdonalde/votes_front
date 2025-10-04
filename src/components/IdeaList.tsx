import type { Idea } from "../types";
import { IdeaCard } from "./IdeaCard";

interface IdeaListProps {
  ideas: Idea[];
  onVote: (ideaId: number) => Promise<void>;
  votingId: number | null;
}
export const IdeaList = ({ ideas, onVote, votingId }: IdeaListProps) => {
  if (ideas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">💡</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          There is no ideas
        </h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {ideas.map((idea) => (
        <IdeaCard
          key={idea.id + idea.description}
          idea={idea}
          onVote={onVote}
          isVoting={votingId === idea.id}
        />
      ))}
    </div>
  );
};
