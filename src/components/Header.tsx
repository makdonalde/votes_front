export const Header = () => {
  return (
    <header className="text-center mb-12">
      <div className="flex justify-center items-center gap-3 mb-4">
        <div className="w-12 h-12 flex items-center justify-center">
          <span className="text-2xl text-white">💡</span>
        </div>
        <h1 className="text-4xl font-bold text-purple-600">Votes for ideas</h1>
      </div>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Choose ideas. You have only 10 votes per ip.
      </p>
    </header>
  );
};
