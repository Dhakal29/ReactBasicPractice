from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi.responses import FileResponse
from pathlib import Path
from contextlib import asynccontextmanager
import models
from database import create_db_and_tables
from routes.auth import router as auth_router
from routes.profile import router as profile_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


app = FastAPI(lifespan=lifespan)
app.include_router(auth_router)
app.include_router(profile_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/")
def read_root():
    return {"Hello": "Hi there! This is the backend server."}



@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}


class MergeRequest(BaseModel):
    first: str
    second: str


@app.post("/merge")
def merge_strings(data: MergeRequest):
    return {"merged": data.first + data.second}

@app.get("/image")
def get_image():
    image_path = (
        Path(__file__).resolve().parent
        / "daily-achievement-e8c5d8dc-5ece-433a-9986-ea8732502cc0.png"
    )
    return FileResponse(image_path, media_type="image/png")

@app.get("/products")
def get_products():
    return [
        {"id": 1, "name": "Apple", "price": 100},
        {"id": 2, "name": "Banana", "price": 60},
        {"id": 3, "name": "Orange", "price": 120},
    ]