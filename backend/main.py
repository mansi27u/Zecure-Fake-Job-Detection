from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional
import joblib
import os
import pandas as pd
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8080",
        "http://127.0.0.1:8080",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------
# Load pipeline
# ---------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PIPELINE_PATH = os.path.join(BASE_DIR, "model", "pipeline.pkl")

try:
    pipeline = joblib.load(PIPELINE_PATH)
    print("✅ Pipeline loaded successfully.")
    print("📦 Loaded from:", PIPELINE_PATH)
    print("🔢 Feature count:", pipeline.named_steps["model"].n_features_in_)
except Exception as e:
    print("❌ Pipeline loading error:", e)
    pipeline = None


# ---------------------------------------------------
# Input Schema
# ---------------------------------------------------

class JobInput(BaseModel):
    description: str
    requirements: Optional[str] = ""
    telecommuting: Optional[bool] = False
    hasCompanyLogo: Optional[bool] = False
    requiredExperience: Optional[str] = ""
    requiredEducation: Optional[str] = ""
    salaryAmount: Optional[str] = ""
    salaryType: Optional[str] = ""


@app.get("/")
def home():
    return {"message": "Fake Job Detection API Running"}


@app.post("/predict")
def predict(job: JobInput):
    if pipeline is None:
        raise HTTPException(status_code=500, detail="Pipeline not loaded")

    try:
        # Convert booleans to numeric
        tele = 1 if job.telecommuting else 0
        logo = 1 if job.hasCompanyLogo else 0

        # Combine text fields (same as training)
        combined_text = (
            f"{job.description or ''} "
            f"{job.requirements or ''} "
            f"{job.requiredEducation or ''}"
        ).lower().strip()

        # Numeric processing (same as training)
        salary_value = float(job.salaryAmount or 0)
        salary_log = np.log1p(salary_value)

        import re

        # Extract numeric value from experience string
        experience_str = str(job.requiredExperience or "0")
        match = re.search(r"\d+", experience_str)
        experience_value = float(match.group()) if match else 0.0

        # Create DataFrame with EXACT same column names as training
        user_df = pd.DataFrame([{
            "text": combined_text,
            "experience": experience_value,
            "salary_log": salary_log,
            "telecommuting": tele,
            "has_company_logo": logo
        }])

        # Predict
        proba = pipeline.predict_proba(user_df)[0]
        pred = int(proba[1] >= 0.5)  # threshold = 0.5 (unchanged)

        return {
            "predictedClass": pred,
            "probClass0": float(proba[0]),
            "probClass1": float(proba[1]),
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))