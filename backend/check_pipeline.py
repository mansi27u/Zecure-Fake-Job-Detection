import joblib

pipeline = joblib.load("model/pipeline.pkl")

print("Pipeline type:", type(pipeline))

tfidf = pipeline.named_steps["tfidf"]
print("TFIDF max_features:", tfidf.max_features)
print("TFIDF ngram_range:", tfidf.ngram_range)

features = tfidf.get_feature_names_out()
print("Vocabulary size:", len(features))

vocab = set(features)

check_terms = [
    "salary", "education", "telecommuting", "has_company_logo",
    "description", "requirements", "experience", "monthly", "yearly", "logo"
]

print("\nTerm presence in vocabulary:")
for term in check_terms:
    print(f"{term}: {term in vocab}")