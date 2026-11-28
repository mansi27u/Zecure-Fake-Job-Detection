import { useState, useCallback } from "react";
import {
  Shield,
  FileText,
  Image as ImageIcon,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  Search,
  CheckCircle2,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import JobInputForm, {
  type JobFormData,
} from "@/components/JobInputForm";

import ImageUpload from "@/components/ImageUpload";

import AnalysisResults, {
  type AnalysisResult,
} from "@/components/AnalysisResults";

const BACKEND_URL = "http://127.0.0.1:8000";

type AnalysisMode = "home" | "text" | "image";

// Backend API call
async function simulateAnalysis(
  data: JobFormData
): Promise<AnalysisResult> {
  const res = await fetch(`${BACKEND_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      description: data.description,
      requirements: data.requirements ?? "",
      telecommuting: Boolean(data.telecommuting),
      hasCompanyLogo: Boolean(data.hasCompanyLogo),
      requiredExperience: data.requiredExperience ?? "",
      requiredEducation: data.requiredEducation ?? "",
      salaryAmount: data.salaryAmount ?? "",
      salaryType: data.salaryType ?? "",
    }),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json?.detail || "Backend request failed");
  }

  const predictedClass = Number(json.predictedClass);
  const prob0 = Number(json.probClass0);
  const prob1 = Number(json.probClass1);

  // Dataset label: 1 = Fake, 0 = Real
  const FAKE_LABEL = 1;

  const isFake = predictedClass === FAKE_LABEL;
  const fakeProb = FAKE_LABEL === 1 ? prob1 : prob0;
  const confidence = isFake ? fakeProb : 1 - fakeProb;

  return {
    isFake,
    confidence,
    topFeatures: [],
  };
}

export default function Index() {
  const [mode, setMode] = useState<AnalysisMode>("home");

  const [result, setResult] =
    useState<AnalysisResult | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const selectMode = (selected: AnalysisMode) => {
    setMode(selected);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = useCallback(
    async (data: JobFormData) => {
      setIsAnalyzing(true);
      setResult(null);
      setError(null);

      try {
        const response = await simulateAnalysis(data);
        setResult(response);
      } catch (e: any) {
        setError(e?.message || "Something went wrong");
      } finally {
        setIsAnalyzing(false);
      }
    },
    []
  );

  const handleImageAnalyze = useCallback(
    async (text: string) => {
      await handleAnalyze({
        description: text,
        requirements: "",
        telecommuting: false,
        hasCompanyLogo: false,
        requiredExperience: "",
        requiredEducation: "",
        salaryAmount: "",
        salaryType: "Monthly",
      } as JobFormData);
    },
    [handleAnalyze]
  );

  return (
    <div className="min-h-screen bg-background">

      {/* HEADER */}

      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <img
              src="/zecure-logo.png"
              alt="Zecure Logo"
              className="h-16 md:h-20 w-auto object-contain"
            />

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-blue-700">
                Zecure
              </h1>

              <p className="text-xs md:text-sm text-gray-500">
                Protecting every opportunity
              </p>
            </div>

          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-green-600">
            <ShieldCheck className="w-5 h-5" />
            AI Fraud Detection System
          </div>

        </div>
      </header>


      <main className="max-w-7xl mx-auto px-5 md:px-10 py-10">

        <AnimatePresence mode="wait">

          {/* ================================= */}
          {/* HOME / WELCOME PAGE */}
          {/* ================================= */}

          {mode === "home" && (

            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >

              {/* HERO SECTION */}

              <section className="text-center max-w-3xl mx-auto pt-5">

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">

                  <ShieldCheck className="w-4 h-4" />

                  Your Safety Comes First

                </div>

                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">

                  Verify Before You{" "}

                  <span className="text-blue-600">
                    Apply.
                  </span>

                </h2>

                <p className="text-gray-500 text-base md:text-lg mt-5 leading-relaxed">

                  Protect yourself from fraudulent job opportunities.
                  Analyze job postings using AI-powered fraud detection
                  and make informed career decisions.

                </p>

              </section>


              {/* SELECTION SECTION */}

              <section className="max-w-5xl mx-auto">

                <div className="text-center mb-8">

                  <h3 className="text-2xl font-bold text-gray-900">

                    How would you like to analyze the job?

                  </h3>

                  <p className="text-gray-500 mt-2">

                    Choose one of the following methods to get started.

                  </p>

                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">


                  {/* TEXT INPUT CARD */}

                  <motion.button
                    type="button"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectMode("text")}
                    className="text-left bg-white border border-gray-200 rounded-2xl p-7 md:p-9 shadow-md hover:shadow-xl hover:border-blue-400 transition-all duration-300 group"
                  >

                    <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">

                      <FileText className="w-8 h-8 text-blue-600" />

                    </div>


                    <h4 className="text-xl font-bold text-gray-900 mb-3">

                      Analyze Using Text

                    </h4>


                    <p className="text-gray-500 text-sm leading-relaxed mb-7">

                      Have a job description available?
                      Paste the job details and provide relevant
                      information to check whether the posting
                      is genuine or potentially fraudulent.

                    </p>


                    <div className="flex items-center justify-between">

                      <span className="font-semibold text-blue-600">

                        Enter Job Details

                      </span>

                      <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-2 transition-transform" />

                    </div>

                  </motion.button>



                  {/* IMAGE INPUT CARD */}

                  <motion.button
                    type="button"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectMode("image")}
                    className="text-left bg-white border border-gray-200 rounded-2xl p-7 md:p-9 shadow-md hover:shadow-xl hover:border-blue-400 transition-all duration-300 group"
                  >

                    <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6 group-hover:bg-indigo-100 transition-colors">

                      <ImageIcon className="w-8 h-8 text-indigo-600" />

                    </div>


                    <h4 className="text-xl font-bold text-gray-900 mb-3">

                      Analyze Using Image

                    </h4>


                    <p className="text-gray-500 text-sm leading-relaxed mb-7">

                      Have a screenshot of a job advertisement?
                      Upload the image to begin the image-based
                      job posting analysis workflow.

                    </p>


                    <div className="flex items-center justify-between">

                      <span className="font-semibold text-indigo-600">

                        Upload Job Screenshot

                      </span>

                      <ArrowRight className="w-5 h-5 text-indigo-600 group-hover:translate-x-2 transition-transform" />

                    </div>

                  </motion.button>

                </div>

              </section>



              {/* HOW IT WORKS */}

              <section className="max-w-5xl mx-auto pt-5">

                <h3 className="text-xl font-bold text-gray-900 text-center mb-8">

                  How Zecure Works

                </h3>


                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                  <div className="text-center p-5">

                    <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 flex items-center justify-center mb-4">

                      <Search className="w-6 h-6 text-blue-600" />

                    </div>

                    <h4 className="font-semibold text-gray-900">

                      1. Submit Job Posting

                    </h4>

                    <p className="text-sm text-gray-500 mt-2">

                      Enter job details or choose the image upload method.

                    </p>

                  </div>


                  <div className="text-center p-5">

                    <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 flex items-center justify-center mb-4">

                      <LockKeyhole className="w-6 h-6 text-blue-600" />

                    </div>

                    <h4 className="font-semibold text-gray-900">

                      2. AI Risk Analysis

                    </h4>

                    <p className="text-sm text-gray-500 mt-2">

                      The trained machine learning model analyzes the submitted information.

                    </p>

                  </div>


                  <div className="text-center p-5">

                    <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 flex items-center justify-center mb-4">

                      <CheckCircle2 className="w-6 h-6 text-blue-600" />

                    </div>

                    <h4 className="font-semibold text-gray-900">

                      3. View Assessment

                    </h4>

                    <p className="text-sm text-gray-500 mt-2">

                      View the predicted result and confidence score.

                    </p>

                  </div>

                </div>

              </section>



              {/* TRUST MESSAGE */}

              <section className="max-w-4xl mx-auto bg-blue-50 border border-blue-100 rounded-xl p-6 text-center">

                <div className="flex justify-center mb-3">

                  <Shield className="w-7 h-7 text-blue-600" />

                </div>

                <p className="text-sm text-gray-600 leading-relaxed">

                  Zecure helps job seekers identify potentially fraudulent
                  job postings through AI-based risk assessment.
                  Always independently verify employers before sharing
                  personal information or accepting job offers.

                </p>

              </section>

            </motion.div>

          )}



          {/* ================================= */}
          {/* TEXT INPUT PAGE */}
          {/* ================================= */}

          {mode === "text" && (

            <motion.div
              key="text"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-7"
            >

              <button
                onClick={() => selectMode("home")}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
              >

                <ArrowLeft className="w-5 h-5" />

                Back to Home

              </button>


              <div className="max-w-3xl">

                <div className="flex items-center gap-3 mb-3">

                  <div className="p-3 rounded-xl bg-blue-50">

                    <FileText className="w-7 h-7 text-blue-600" />

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold text-gray-900">

                      Text-Based Job Analysis

                    </h2>

                    <p className="text-sm text-gray-500">

                      Enter the details of the job posting below.

                    </p>

                  </div>

                </div>


                <p className="text-sm text-gray-500 mt-4">

                  Fill in the job description and other available
                  information. Fields can be left blank when the
                  information is not provided in the posting.

                </p>

              </div>


              <JobInputForm
                onAnalyze={handleAnalyze}
                isAnalyzing={isAnalyzing}
              />

              {renderAnalysis()}

            </motion.div>

          )}



          {/* ================================= */}
          {/* IMAGE INPUT PAGE */}
          {/* ================================= */}

          {mode === "image" && (

            <motion.div
              key="image"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-7"
            >

              <button
                onClick={() => selectMode("home")}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
              >

                <ArrowLeft className="w-5 h-5" />

                Back to Home

              </button>


              <div className="max-w-3xl">

                <div className="flex items-center gap-3 mb-3">

                  <div className="p-3 rounded-xl bg-indigo-50">

                    <ImageIcon className="w-7 h-7 text-indigo-600" />

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold text-gray-900">

                      Image-Based Job Analysis

                    </h2>

                    <p className="text-sm text-gray-500">

                      Upload a screenshot of the job posting.

                    </p>

                  </div>

                </div>


                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-5">

                  <h4 className="font-semibold text-gray-800 mb-2">

                    Before uploading

                  </h4>

                  <ul className="text-sm text-gray-600 space-y-2">

                    <li>• Upload a clear and readable job screenshot.</li>

                    <li>• Supported formats: PNG, JPG and WEBP.</li>

                    <li>• Make sure important job information is visible.</li>

                  </ul>

                </div>

              </div>


              <ImageUpload
                onExtractAndAnalyze={handleImageAnalyze}
                isAnalyzing={isAnalyzing}
              />


              {renderAnalysis()}

            </motion.div>

          )}

        </AnimatePresence>

      </main>



      {/* FOOTER */}

      <footer className="border-t bg-white mt-16">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center">

          <p className="text-sm text-gray-500">

            © {new Date().getFullYear()} Zecure. AI-Powered Fake Job Detection System.

          </p>

        </div>

      </footer>

    </div>
  );


  // =================================
  // SHARED ANALYSIS RESULT SECTION
  // =================================

  function renderAnalysis() {
    return (
      <div className="space-y-6">

        {error && !isAnalyzing && (

          <div className="bg-red-50 border border-red-200 rounded-xl p-5">

            <p className="font-semibold text-red-600">

              Analysis Error

            </p>

            <p className="text-sm text-gray-600 mt-2">

              {error}

            </p>

            <p className="text-xs text-gray-500 mt-2">

              Check that the FastAPI backend is running at {BACKEND_URL}.

            </p>

          </div>

        )}


        {isAnalyzing && (

          <div className="bg-white border rounded-xl p-10 text-center shadow-sm">

            <div className="w-12 h-12 mx-auto mb-4 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />

            <p className="font-semibold text-gray-800">

              Analyzing Job Posting...

            </p>

            <p className="text-sm text-gray-500 mt-2">

              Please wait while the machine learning model processes the information.

            </p>

          </div>

        )}


        {result && !isAnalyzing && (

          <div className="space-y-5">

            <AnalysisResults result={result} />

            <button
              onClick={() => {
                setResult(null);
                setError(null);
                setMode("home");
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >

              Analyze Another Job

            </button>

          </div>

        )}

      </div>
    );
  }
}
