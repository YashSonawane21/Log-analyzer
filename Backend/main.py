from fastapi import FastAPI, UploadFile, File
import os
import shutil

from log_parser import read_log
from analyzer import (
    classify_logs,
    count_errors,
    service_error_count,
    error_timeline,
    root_cause_analysis,
    detect_error_patterns
)

app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all origins (or put your frontend URL)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "../sample_logs"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.get("/")
def home():
    return {"message": "Log Analyzer Running"}


@app.post("/upload-log")
async def upload_log(file: UploadFile = File(...)):

    # Save uploaded file
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Read logs
    logs = read_log(file_path)

    # Classify logs
    errors, warnings, info = classify_logs(logs)

    # Error frequency analysis
    error_freq = count_errors(errors)

    # Service error distribution
    service_errors = service_error_count(errors)

    # Error timeline
    timeline = error_timeline(errors)

    # Root cause detection
    root_cause = root_cause_analysis(error_freq, service_errors)

    # Error pattern detection
    error_patterns = detect_error_patterns(errors)

    return {
        "filename": file.filename,
        "total_logs": len(logs),
        "total_errors": len(errors),
        "total_warnings": len(warnings),
        "total_info": len(info),
        "error_frequency": error_freq,
        "service_error_distribution": service_errors,
        "error_timeline": timeline,
        "root_cause_analysis": root_cause,
        "error_patterns": error_patterns
    }