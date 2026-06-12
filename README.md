# chat_Bot
🤖 AI Chatbot

A full-stack AI chatbot application featuring a responsive user interface and a robust backend API.
🚀 Features

🛠️ Tech Stack
Frontend: javascript, React, Vue
Backend: Python, FastAPI
AI Engine: Ollama

📂 Project Structure
Plaintext

    ├── backend/            # Python backend (API, AI logic)
    │   ├── .venv/          # Python virtual environment (ignored)
    │   └── main.py
    ├── frontend/           # Frontend application
    │   └── chat_frontend/  # Web app source code
    │       ├── node_modules/ # Dependencies (ignored)
    │       └── ...
    └── .gitignore          # Git ignore rules

⚙️ Getting Started
Prerequisites

Python (3.10+ recommended)

### Backend setup

1. open the clone directory or repo.:
 
       cd local_chat_Bot


2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   # On Mac/Linux:
   source .venv/bin/activate
   # On Windows:
   .venv\Scripts\activate

3. Navigate to the backend directory:
 
       cd backend

4. install ollama engine:

       curl -fsSL https://ollama.com/install.sh | sh
       ollama pull qwen2.5:1.5b

5. Install the required dependencies:

       pip install -r requirements.txt


6. run the server:
   ```
   
    uvicorn main:app --reload


---

### Frontend Setup

1. Navigate to the frontend directory in new terminal or new tab in termainal:
   ```bash
   
   cd local_chat_Bot

2. Activate the virtual environment:
   ```bash
   
   # On Mac/Linux:
   source .venv/bin/activate
   # On Windows:
   .venv\Scripts\activate

Install the Node modules:
Bash

    npm install


3. Start the local development server:
   ```bash
   
   npm run dev

Open your browser and navigate to http://localhost:3000 (or the port specified in your terminal) to chat with your bot!
