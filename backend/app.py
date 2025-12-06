from fastapi import FastAPI
from pydantic import BaseModel
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId

app = FastAPI()

client = AsyncIOMotorClient("mongodb://mongo:27017")
db = client.notesdb
collection = db.notes

class Note(BaseModel):
    title: str
    body: str | None = None


@app.get("/health")
async def health():
    return {"status":"ok"}

@app.get("/notes")
async def get_notes():
    docs = []
    async for doc in collection.find():
        doc["_id"] = str(doc["_id"])
        docs.append(doc)
    return docs


@app.post("/notes")
async def create_note(note: Note):
    res = await collection.insert_one(note.dict())
    return {"id": str(res.inserted_id), **note.dict()}