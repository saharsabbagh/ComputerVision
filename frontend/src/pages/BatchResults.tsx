import { motion } from "framer-motion";
import type { UnifiedResult } from "../types";
import { ResultsTable } from "../components/ResultsTable";

interface BatchResultsProps {
  results: UnifiedResult[];
}

export function BatchResults({ results }: BatchResultsProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <ResultsTable results={results} />
    </motion.div>
  );
}
