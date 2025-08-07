from fastapi import FastAPI, HTTPException, Depends, status, UploadFile, File
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pymongo import MongoClient
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
import os
import uuid
from pathlib import Path
import shutil

# Environment variables
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/ue_showcase")
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-here")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

# Initialize FastAPI
app = FastAPI(title="UE Showcase API", description="API for Unreal Engine Showcase Website")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
client = AsyncIOMotorClient(MONGO_URL)
db = client.ue_showcase

# Authentication setup
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# Create uploads directory
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Pydantic models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    email: str
    hashed_password: str
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

class BlogPost(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    excerpt: str
    featured_image: Optional[str] = None
    tags: List[str] = []
    published: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class FABPlugin(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    fab_url: str
    version: str
    price: Optional[str] = None
    images: List[str] = []
    category: str
    tags: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Game(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    long_description: str
    genre: str
    status: str  # "In Development", "Released", "Concept"
    featured_image: Optional[str] = None
    screenshots: List[str] = []
    videos: List[str] = []
    assets_3d: List[str] = []
    development_images: List[str] = []
    technologies: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class Token(BaseModel):
    access_token: str
    token_type: str

# Helper functions
def clean_mongo_doc(doc):
    """Remove MongoDB ObjectId from document"""
    if doc and '_id' in doc:
        del doc['_id']
    return doc

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm="HS256")
    return encoded_jwt

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = await db.users.find_one({"username": username})
    if user is None:
        raise credentials_exception
    return clean_mongo_doc(user)

# Routes
@app.get("/")
async def root():
    return {"message": "UE Showcase API is running!"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "ue-showcase-api"}

# Authentication routes
@app.post("/api/auth/login", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends()):
    user = await db.users.find_one({"username": form_data.username})
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user["username"]}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

# Blog routes
@app.get("/api/blog/posts")
async def get_blog_posts(published_only: bool = True):
    filter_query = {"published": True} if published_only else {}
    posts = []
    async for post in db.blog_posts.find(filter_query).sort("created_at", -1):
        posts.append(clean_mongo_doc(post))
    return posts

@app.get("/api/blog/posts/{post_id}")
async def get_blog_post(post_id: str):
    post = await db.blog_posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return clean_mongo_doc(post)

@app.post("/api/blog/posts")
async def create_blog_post(post: BlogPost, current_user: dict = Depends(get_current_user)):
    post_dict = post.dict()
    await db.blog_posts.insert_one(post_dict)
    return clean_mongo_doc(post_dict)

@app.put("/api/blog/posts/{post_id}")
async def update_blog_post(post_id: str, post: BlogPost, current_user: dict = Depends(get_current_user)):
    post_dict = post.dict()
    post_dict["updated_at"] = datetime.utcnow()
    await db.blog_posts.update_one({"id": post_id}, {"$set": post_dict})
    return clean_mongo_doc(post_dict)

@app.delete("/api/blog/posts/{post_id}")
async def delete_blog_post(post_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.blog_posts.delete_one({"id": post_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return {"message": "Blog post deleted successfully"}

# FAB Plugins routes
@app.get("/api/fab/plugins")
async def get_fab_plugins():
    plugins = []
    async for plugin in db.fab_plugins.find().sort("created_at", -1):
        plugins.append(clean_mongo_doc(plugin))
    return plugins

@app.get("/api/fab/plugins/{plugin_id}")
async def get_fab_plugin(plugin_id: str):
    plugin = await db.fab_plugins.find_one({"id": plugin_id})
    if not plugin:
        raise HTTPException(status_code=404, detail="FAB plugin not found")
    return clean_mongo_doc(plugin)

@app.post("/api/fab/plugins")
async def create_fab_plugin(plugin: FABPlugin, current_user: dict = Depends(get_current_user)):
    plugin_dict = plugin.dict()
    await db.fab_plugins.insert_one(plugin_dict)
    return clean_mongo_doc(plugin_dict)

@app.put("/api/fab/plugins/{plugin_id}")
async def update_fab_plugin(plugin_id: str, plugin: FABPlugin, current_user: dict = Depends(get_current_user)):
    plugin_dict = plugin.dict()
    await db.fab_plugins.update_one({"id": plugin_id}, {"$set": plugin_dict})
    return clean_mongo_doc(plugin_dict)

@app.delete("/api/fab/plugins/{plugin_id}")
async def delete_fab_plugin(plugin_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.fab_plugins.delete_one({"id": plugin_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="FAB plugin not found")
    return {"message": "FAB plugin deleted successfully"}

# Games routes
@app.get("/api/games")
async def get_games():
    games = []
    async for game in db.games.find().sort("created_at", -1):
        games.append(clean_mongo_doc(game))
    return games

@app.get("/api/games/{game_id}")
async def get_game(game_id: str):
    game = await db.games.find_one({"id": game_id})
    if not game:
        raise HTTPException(status_code=404, detail="Game not found")
    return clean_mongo_doc(game)

@app.post("/api/games")
async def create_game(game: Game, current_user: dict = Depends(get_current_user)):
    game_dict = game.dict()
    await db.games.insert_one(game_dict)
    return clean_mongo_doc(game_dict)

@app.put("/api/games/{game_id}")
async def update_game(game_id: str, game: Game, current_user: dict = Depends(get_current_user)):
    game_dict = game.dict()
    game_dict["updated_at"] = datetime.utcnow()
    await db.games.update_one({"id": game_id}, {"$set": game_dict})
    return clean_mongo_doc(game_dict)

@app.delete("/api/games/{game_id}")
async def delete_game(game_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.games.delete_one({"id": game_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Game not found")
    return {"message": "Game deleted successfully"}

# File upload route
@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...), current_user: dict = Depends(get_current_user)):
    file_extension = file.filename.split(".")[-1]
    file_name = f"{uuid.uuid4()}.{file_extension}"
    file_path = UPLOAD_DIR / file_name
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    return {"filename": file_name, "url": f"/uploads/{file_name}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)