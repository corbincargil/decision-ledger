from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()


class Upload(BaseModel):
    id: str
    filename: str
    status: str
    total_count: int
    processed_count: int
    error_count: int
    started_at: str
    completed_at: str
    avg_latency_ms: int
    model_version: str
    prompt_version: str


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Decision Ledger API is running!"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.get("/uploads")
async def get_uploads():
    return {"uploads": []}


@app.post("/uploads/")
async def create_upload(upload: Upload):
    print(upload)
    return upload
