import { Header } from "./components/Header";
import { Ideas } from "./components/Ideas";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        <main>
          <Ideas />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
