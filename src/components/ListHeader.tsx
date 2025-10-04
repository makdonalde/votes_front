import { ArrowPathIcon } from "@heroicons/react/16/solid";

interface ListHeaderProps {
  loading: boolean;
  refetch: () => void;
}

export const ListHeader = (props: ListHeaderProps) => {
  const { loading, refetch } = props;
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-semibold text-gray-800">List of ideas</h2>
      <button
        onClick={refetch}
        disabled={loading}
        className="flex items-center gap-2 bg-white text-gray-700 hover:bg-gray-50 font-medium py-2 px-4 rounded-lg border border-gray-300 transition-colors duration-200"
      >
        <ArrowPathIcon className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        Refresh
      </button>
    </div>
  );
};
