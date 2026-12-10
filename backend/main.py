from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi.responses import FileResponse
from pathlib import Path
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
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