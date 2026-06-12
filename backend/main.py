import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import ollama
import psutil


from contextlib import asynccontextmanager
from fastapi import FastAPI
import anyio  # or asyncio


# from dotenv import load_dotenv
# from google import genai
# from google.genai import types

# Load environment variables
# load_dotenv()
# 1. Define the lifespan (startup and shutdown) logic
@asynccontextmanager
async def lifespan(app: FastAPI):
    # [-- STARTUP LOGIC --]
    print("Backend starting up... initializing resources.")
    db_pool = "Your DB Connection Instance" 
    
    yield  # 🟢 The app runs while paused here
    
    # [-- SHUTDOWN LOGIC --]
    print("Backend shutting down... cleaning up all processes.")
    
    # Example: Close database connections gracefully
    # await db_pool.close()
    
    # Example: If you opened any background subprocesses, kill them here
    print("All processes successfully closed.")

# 2. Pass the lifespan to your FastAPI app
app = FastAPI(lifespan=lifespan)

@app.get("/")
def read_root():
    return {"status": "running"}



app = FastAPI()

# 1. CONFIGURE CORS (Cross-Origin Resource Sharing)
# This allows your Vite frontend (running on port 5173) to securely access this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173/api/chat","*"], # Your React dev server address
    allow_credentials=True,
    allow_methods=["*"],                     # Allows GET, POST, OPTIONS, etc.
    allow_headers=["*"],                     # Allows all custom headers
)

# Initialize the Gemini Client
# client = genai.Client()

# 2. DEFINE THE DATA SCHEMAS (Pydantic models)
class Message(BaseModel):
    id: str
    role: str
    text: str

class ChatPayload(BaseModel):
    # model: str
    messages: List[Message]


@app.get("/")
async def root():
    return {"status": "Backend is running smoothly"}
# 3. CORE CHAT ROUTE
# @app.post("/api/chat")
@app.post("/api/chat")
async def chat_endpoint(payload: ChatPayload):
    try:
        formatted_messages = []
        for msg in payload.messages:
            formatted_messages.append({
                'role': msg.role,
                'content': msg.text
            })

        # Double check that model='llama3' matches what you pulled!
        total_threads = psutil.cpu_count(logical=True)
        response = ollama.chat(
            model='qwen2.5:1.5b',
            messages=formatted_messages,
            options={
                'num_thread': total_threads,  # Dedicates all logical cores
                # 'num_predict': 128,          # Limits long wandering replies
                'temperature': 0.7           # Keeps token evaluation predictable
            }
        )

        return {"reply": response['message']['content']}

    except Exception as e:
        # This print line sends the actual error directly to your terminal screen!
        print(f"CRITICAL BACKEND ERROR: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Ollama Error: {str(e)}")

# Run using standard uvicorn worker if executed directly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=5000, reload=True)