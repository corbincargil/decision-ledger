from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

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


# CORS - using environment variables
allowed_origins = os.environ.get(
    'ALLOWED_ORIGINS').split(',')

print(allowed_origins)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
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
