from fastapi import FastAPI

app = FastAPI(
    title="MultiAgent API",
    version="1.0.0",
    description="Backend API for MultiAgent"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to MultiAgent API 🚀"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }