from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from routers import health, uploads
import os
# Load environment variables
load_dotenv()

app = FastAPI(root_path="/api")


# CORS - using environment variables
allowed_origins = os.environ.get(
    'ALLOWED_ORIGINS').split(',')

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

app.include_router(health.router)
app.include_router(uploads.router)
