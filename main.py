from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI(
    title="GitHub Skill Gap Analyzer",
    description="Analyze GitHub profiles and identify developer skill gaps",
    version="1.0"
)

# Allow React frontend to connect with FastAPI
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
        "message": "GitHub Skill Gap Analyzer API is running"
    }


@app.get("/github/{username}")
def get_github_profile(username: str):

    url = f"https://api.github.com/users/{username}"

    response = requests.get(url, timeout=10)

    if response.status_code == 404:
        raise HTTPException(
            status_code=404,
            detail="GitHub user not found"
        )

    if response.status_code != 200:
        raise HTTPException(
            status_code=500,
            detail="Unable to fetch GitHub profile"
        )

    user = response.json()

    return {
        "username": user["login"],
        "name": user["name"],
        "profile_picture": user["avatar_url"],
        "bio": user["bio"],
        "public_repositories": user["public_repos"],
        "followers": user["followers"],
        "following": user["following"],
        "github_url": user["html_url"]
    }