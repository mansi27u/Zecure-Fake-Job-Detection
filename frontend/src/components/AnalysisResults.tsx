import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, BarChart3, Zap } from "lucide-react";

export interface AnalysisResult {
  isFake: boolean;
  confidence: number;
  topFeatures: { feature: string; score: number }[];
}

interface Props {
  result: AnalysisResult;
}

export default function AnalysisResults({ result }: Props) {
  const isReal = !result.isFake;
  const percentage = Math.round(result.confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-5"
    >
      {/* Verdict Card */}
      <div className={`glass-card p-6 ${isReal ? "glow-success" : "glow-destructive"}`}>
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-xl ${isReal ? "bg-success/15 border border-success/30" : "bg-destructive/15 border border-destructive/30"}`}>
            {isReal ? (
              <ShieldCheck className="w-8 h-8 text-success" />
            ) : (
              <ShieldAlert className="w-8 h-8 text-destructive" />
            )}
          </div>
          <div className="flex-1">
            <h3 className={`text-2xl font-bold ${isReal ? "text-success" : "text-destructive"}`}>
              {isReal ? "LEGITIMATE JOB" : "FAKE JOB DETECTED"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {isReal
                ? "This job posting appears to be genuine"
                : "Warning: This job posting shows signs of being fraudulent"}
            </p>
          </div>
        </div>
      </div>

      {/* Confidence Gauge */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground">Prediction Confidence</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <ConfidenceBar
            label="Real Job Probability"
            value={isReal ? percentage : 100 - percentage}
            color="success"
          />
          <ConfidenceBar
            label="Fake Job Probability"
            value={isReal ? 100 - percentage : percentage}
            color="destructive"
          />
        </div>

        <div className="text-center">
          <span className="font-mono text-3xl font-bold text-foreground">{percentage}%</span>
          <p className="text-xs text-muted-foreground mt-1">
            Model confidence in {isReal ? "legitimacy" : "fraudulence"}
          </p>
        </div>
      </div>

      {/* TF-IDF Features */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground">ZECURE: AI Fraud Detection System </h3>
        </div>

        <div className="space-y-3">
          {result.topFeatures.map((feat, i) => (
            <motion.div
              key={feat.feature}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <span className="font-mono text-xs text-muted-foreground w-5">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-mono text-foreground">{feat.feature}</span>
                  <span className="text-xs font-mono text-muted-foreground">{feat.score.toFixed(4)}</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(feat.score / result.topFeatures[0].score) * 100}%` }}
                    transition={{ delay: i * 0.08 + 0.3, duration: 0.5 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ConfidenceBar({ label, value, color }: { label: string; value: number; color: "success" | "destructive" }) {
  const bg = color === "success" ? "bg-success" : "bg-destructive";
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className={`text-sm font-mono font-bold ${color === "success" ? "text-success" : "text-destructive"}`}>
          {value}%
        </span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full ${bg} rounded-full`}
        />
      </div>
    </div>
  );
}
