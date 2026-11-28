import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Shield, Search, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export interface JobFormData {
  description: string;
  requirements: string;
  telecommuting: boolean;
  hasCompanyLogo: boolean;
  requiredExperience: string;
  requiredEducation: string;
  salaryAmount: string;
  salaryType: string;
}

interface Props {
  onAnalyze: (data: JobFormData) => void;
  isAnalyzing: boolean;
}

const experienceLevels = [
  "Not Specified",
  "0 Experience",
  "1-2 Year Experience",
  "1-5 Year Experience",
  "More than 5 Year Experience",
];

export default function JobInputForm({ onAnalyze, isAnalyzing }: Props) {
  const [form, setForm] = useState<JobFormData>({
    description: "",
    requirements: "",
    telecommuting: false,
    hasCompanyLogo: false,
    requiredExperience: "",
    requiredEducation: "",
    salaryAmount: "",
    salaryType: "Monthly",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(form);
  };

  const handleSalaryChange = (value: string) => {
    const numericOnly = value.replace(/[^0-9]/g, "");
    setForm({ ...form, salaryAmount: numericOnly });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-8 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Job Details Input
          </h2>
          <p className="text-sm text-muted-foreground">
            Enter job details for AI-based fraud risk assessment
          </p>
        </div>
      </div>

      {/* Job Description */}
      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">
          Job Description
        </Label>
        <Textarea
          placeholder="Paste the full job description here..."
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          className="min-h-[130px] bg-secondary/50 border-border/50 text-foreground font-mono text-sm resize-none"
        />
      </div>

      {/* Requirements */}
      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">
          Requirements
        </Label>
        <Textarea
          placeholder="Paste job requirements here..."
          value={form.requirements}
          onChange={(e) =>
            setForm({ ...form, requirements: e.target.value })
          }
          className="min-h-[90px] bg-secondary/50 border-border/50 text-foreground font-mono text-sm resize-none"
        />
      </div>

      {/* Experience + Education */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Required Experience
          </Label>
          <Select
            value={form.requiredExperience}
            onValueChange={(v) =>
              setForm({ ...form, requiredExperience: v })
            }
          >
            <SelectTrigger className="bg-secondary/50 border-border/50">
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {experienceLevels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Required Education
          </Label>
          <Input
            placeholder="Enter required education..."
            value={form.requiredEducation}
            onChange={(e) =>
              setForm({ ...form, requiredEducation: e.target.value })
            }
            className="bg-secondary/50 border-border/50"
          />
        </div>
      </div>

      {/* Salary Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Salary Amount
          </Label>
          <Input
            type="text"
            inputMode="numeric"
            placeholder="Enter salary amount"
            value={form.salaryAmount}
            onChange={(e) => handleSalaryChange(e.target.value)}
            className="bg-secondary/50 border-border/50"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Salary Type
          </Label>
          <Select
            value={form.salaryType}
            onValueChange={(v) =>
              setForm({ ...form, salaryType: v })
            }
          >
            <SelectTrigger className="bg-secondary/50 border-border/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Monthly">Monthly</SelectItem>
              <SelectItem value="Yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Switches */}
      <div className="flex flex-wrap gap-8">
        <div className="flex items-center gap-3">
          <Switch
            checked={form.telecommuting}
            onCheckedChange={(v) =>
              setForm({ ...form, telecommuting: v })
            }
          />
          <Label className="text-sm text-muted-foreground">
            Telecommuting
          </Label>
        </div>

        <div className="flex items-center gap-3">
          <Switch
            checked={form.hasCompanyLogo}
            onCheckedChange={(v) =>
              setForm({ ...form, hasCompanyLogo: v })
            }
          />
          <Label className="text-sm text-muted-foreground">
            Has Company Logo
          </Label>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isAnalyzing || !form.description.trim()}
        className="w-full h-12 text-base font-semibold"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Running Risk Analysis...
          </>
        ) : (
          <>
            <Search className="w-5 h-5 mr-2" />
            Run Fraud Detection
          </>
        )}
      </Button>
    </motion.form>
  );
}