import Feed from "./components/Feed";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Infinite Scroll Feed
            </h1>
          </div>

          <button className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold hover:bg-blue-600">
            Explore
          </button>
        </div>
      </header>

      <main>
        <Feed />
      </main>
    </div>
  );
};

export default App;
