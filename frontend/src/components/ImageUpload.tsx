import { useState, useRef } from "react";
import { Upload, Image as ImageIcon, FileText, X, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onExtractAndAnalyze: (text: string) => void;
  isAnalyzing: boolean;
}

export default function ImageUpload({ onExtractAndAnalyze, isAnalyzing }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
      // Simulate OCR extraction
      simulateOCR();
    };
    reader.readAsDataURL(file);
  };

  const simulateOCR = () => {
    // In production, this would call an OCR API
    setTimeout(() => {
      setExtractedText(
        "Note: OCR text extraction requires a backend service (e.g., Google Vision API, Tesseract). " +
        "Connect your backend to enable automatic text extraction from job posting images. " +
        "For now, you can manually copy the text from the image and use the form on the left."
      );
    }, 1500);
  };

  const clear = () => {
    setPreview(null);
    setExtractedText("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-6 space-y-4"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <ImageIcon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Image Upload</h2>
          <p className="text-sm text-muted-foreground">Upload a screenshot of a job posting</p>
        </div>
      </div>

      {!preview ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) handleFile(file);
          }}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border/50 hover:border-primary/40 hover:bg-secondary/30"
          }`}
        >
          <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Drag & drop an image or <span className="text-primary font-medium">browse</span>
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">PNG, JPG, WEBP supported</p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="relative group">
              <img
                src={preview}
                alt="Job posting"
                className="w-full rounded-lg border border-border/50 max-h-48 object-cover"
              />
              <button
                onClick={clear}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 text-muted-foreground hover:text-destructive transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {extractedText ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Extracted Text</span>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3 max-h-32 overflow-y-auto">
                  <p className="text-xs font-mono text-muted-foreground leading-relaxed">
                    {extractedText}
                  </p>
                </div>
                <Button
                  onClick={() => onExtractAndAnalyze(extractedText)}
                  disabled={isAnalyzing}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
                >
                  {isAnalyzing ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...</>
                  ) : (
                    <><Search className="w-4 h-4 mr-2" /> Analyze Extracted Text</>
                  )}
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 py-3">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">Extracting text...</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  );
}
