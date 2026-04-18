from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from chatbot import get_chatbot_response

app = FastAPI()

# ✅ CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserInput(BaseModel):
    message: str

@app.get("/")
def home():
    return {"message": "AI Voice Chatbot is running"}

@app.post("/chat")
def chat(input: UserInput):
    reply = get_chatbot_response(input.message)
    return {"reply": reply}