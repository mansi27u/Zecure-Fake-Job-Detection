# Zecure - Fake Job Posting Detection

Zecure is an AI-powered fake job posting detection system that analyzes job descriptions and predicts whether a job opportunity is potentially fraudulent or legitimate using machine learning.

## Problem Statement

Online job platforms contain fraudulent job postings designed to mislead job seekers, collect personal information, or conduct financial scams. Zecure aims to help users assess the credibility of job postings before applying.

## Key Features

- **Text-Based Analysis:** Analyze job descriptions to identify potentially fraudulent postings.
- **Image-Based Analysis:** Upload job-related images for analysis through the application.
- **Machine Learning Prediction:** Uses a trained machine learning pipeline to classify job postings.
- **Prediction Results:** Displays the classification results through a user-friendly interface.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### Backend
- Python
- FastAPI
- Uvicorn

### Machine Learning
- Scikit-learn
- TF-IDF (if used in the trained pipeline)
- Pickle for model serialization

## Project Structure

```text
Zecure-Fake-Job-Detection/
│
├── backend/
│   ├── model/
│   │   └── pipeline.pkl
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Zecure-Fake-Job-Detection
```

### 2. Set Up the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Model

The application uses a trained machine learning pipeline stored in:

`backend/model/pipeline.pkl`

The backend loads this pipeline to process job descriptions and generate predictions.

## Future Enhancements

- Integration with external job-platform verification sources.
- Domain and company reputation analysis.
- Explainable AI for identifying suspicious job-posting patterns.
- Improved OCR-based extraction from uploaded job-posting images.

## Disclaimer

Zecure provides automated predictions to assist users in evaluating job postings. Predictions are not a guarantee that a job opportunity is legitimate or fraudulent. Users should independently verify employers and job offers.

## Author

Developed as a machine learning and full-stack development project.
