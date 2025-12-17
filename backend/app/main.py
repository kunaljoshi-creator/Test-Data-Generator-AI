from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.models import GenerateRequest, GenerateResponse
from app.services import generate_test_data

app = FastAPI(title=settings.PROJECT_NAME)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": f"{settings.PROJECT_NAME} API is running"}

@app.post("/generate", response_model=GenerateResponse)
def generate_data(request: GenerateRequest):
    try:
        # Convert schema to string if it's a dict
        schema_str = str(request.schema_input)
        
        result = generate_test_data(
            schema=schema_str,
            requirement=request.requirement,
            count=request.count,
            data_type=request.type
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
