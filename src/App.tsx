import NoteList from "./components/NoteList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="text-center p-6 bg-blue-950 text-white">
        <h1 className="text-3xl font-bold">Notas Markdown</h1>
      </header>
      <main className="flex-grow p-4 flex flex-col items-center pb-20">
        <NoteList />
      </main>
      <Footer />
    </div>
  );
}

export default App;