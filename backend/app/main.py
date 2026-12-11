
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Myanmar Rice AI System",
    description="မြန်မာဆန်စက်များအတွက် AI အခြေပြု ဆန်ထွက်နှုန်းခန့်မှန်းစနစ်",
    version="1.0.0"
)

# Allow React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "မြန်မာဆန် AI စနစ်မှ ကြိုဆိုပါတယ်"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "success",
        "message": "Backend အလုပ်လုပ်နေပါပြီ"
    }
