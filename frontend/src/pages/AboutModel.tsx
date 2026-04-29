import { AlertTriangle, Brain, Film, Microscope, ShieldQuestion } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

const limitations = [
  "The model is not a perfect deepfake detector.",
  "Results depend on the training dataset of AI-generated and real human images.",
  "Heavy compression, filters, screenshots, or low-resolution media can reduce accuracy.",
  "The model may fail on AI generators or real images that are very different from the training data.",
  "Predictions should be treated as estimates, not forensic proof.",
];

export function AboutModel() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>About the Detector</CardTitle>
            <CardDescription>Simple explanation of how RealVision estimates AI-generated vs real media.</CardDescription>
          </div>
          <Brain className="h-6 w-6 text-rv-primary" />
        </CardHeader>
        <div className="grid gap-4 md:grid-cols-3">
          <InfoBlock
            icon={Microscope}
            title="Image Classification"
            text="The detector was trained on a dataset of AI-generated and real human images. It estimates whether an uploaded image appears AI-generated or real."
          />
          <InfoBlock
            icon={Film}
            title="Video Sampling"
            text="For videos, the app samples frames and classifies each frame individually using the same image model."
          />
          <InfoBlock
            icon={ShieldQuestion}
            title="Majority Voting"
            text="The final video result is calculated from frame predictions using majority voting and average confidence."
          />
        </div>
      </Card>

      <Card className="border-rv-warning/30 bg-rv-warning/10">
        <CardHeader>
          <div>
            <CardTitle>Limitations and Responsible Use</CardTitle>
            <CardDescription>Use results as decision support only.</CardDescription>
          </div>
          <AlertTriangle className="h-6 w-6 text-rv-warning" />
        </CardHeader>
        <ul className="grid gap-3 text-sm text-yellow-50 md:grid-cols-2">
          {limitations.map((item) => (
            <li key={item} className="rounded-xl border border-rv-warning/20 bg-slate-950/20 p-3">
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
}

function InfoBlock({ icon: Icon, title, text }: { icon: typeof Microscope; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-rv-border bg-rv-elevated/60 p-5">
      <Icon className="mb-4 h-6 w-6 text-rv-primary" />
      <h3 className="font-semibold text-rv-text">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-rv-muted">{text}</p>
    </div>
  );
}
