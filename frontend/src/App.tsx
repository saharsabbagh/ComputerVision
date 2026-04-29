import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { PageId, UnifiedResult } from "./types";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { AboutModel } from "./pages/AboutModel";
import { BatchResults } from "./pages/BatchResults";
import { ImageDetection } from "./pages/ImageDetection";
import { Overview } from "./pages/Overview";
import { VideoDetection } from "./pages/VideoDetection";

export default function App() {
  const [activePage, setActivePage] = useState<PageId>("overview");
  const [results, setResults] = useState<UnifiedResult[]>([]);

  function addResults(newResults: UnifiedResult[]) {
    setResults((current) => [...newResults, ...current]);
  }

  const page = useMemo(() => {
    switch (activePage) {
      case "image":
        return <ImageDetection onResults={addResults} />;
      case "video":
        return <VideoDetection onResults={addResults} />;
      case "batch":
        return <BatchResults results={results} />;
      case "about":
        return <AboutModel />;
      case "overview":
      default:
        return <Overview results={results} />;
    }
  }, [activePage, results]);

  return (
    <div className="min-h-screen text-rv-text">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main className="px-4 pb-10 pt-72 lg:ml-80 lg:px-8 lg:pt-8">
        <Header results={results} />
        <AnimatePresence mode="wait">{page}</AnimatePresence>
      </main>
    </div>
  );
}
