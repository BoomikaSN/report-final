import { useState } from "react";
import UploadForm from "./components/UploadForm";
import ResultDisplay from "./components/ResultDisplay";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./styles.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scrollToResults = () => {
    const element = document.getElementById("results");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const handleResult = (data) => {
    setResult(data);
    setTimeout(scrollToResults, 100);
  };

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        {!result && <Hero />}

        <div className={`upload-panel ${result ? 'compact' : ''}`}>
          <UploadForm
            setResult={handleResult}
            setLoading={setLoading}
            setError={setError}
          />
        </div>

        {loading && <Loader />}

        {error && <div className="error-toast">{error}</div>}

        {result && !loading && (
          <div id="results" className="fade-in-up">
            <ResultDisplay data={result} />
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 MedExplain AI. For educational purposes only.</p>
      </footer>
    </div>
  );
}

export default App;
