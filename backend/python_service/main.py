from fastapi import FastAPI
from sentence_transformers import SentenceTransformer
from pydantic import BaseModel


app = FastAPI()

print("Loading embedding model...")

model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2",
    device="cpu"
)

print("Embedding model loaded!")


@app.get("/")
def home():
    return {"message": "Python Embedding API is running!"}




class TextRequest(BaseModel):
    text: str


@app.post("/embed")
def create_embedding(request: TextRequest):

    embedding = model.encode(request.text)

    return {
        "embedding": embedding.tolist(),
        "dimensions": len(embedding)
    }