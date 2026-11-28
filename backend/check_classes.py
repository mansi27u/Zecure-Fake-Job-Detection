import joblib

pipeline = joblib.load("model/pipeline.pkl")

print("Pipeline loaded ✅")
print("pipeline.classes_ =", pipeline.classes_)

test_text = "Software Engineer at Infosys. Full-time. Salary 10 LPA. Apply on company careers page."
proba = pipeline.predict_proba([test_text])[0]
pred = pipeline.predict([test_text])[0]

print("predict() =", pred)
print("predict_proba() =", proba)