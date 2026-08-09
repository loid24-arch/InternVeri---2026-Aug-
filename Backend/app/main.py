from fastapi import FastAPI
from .database import Base, engine
from . import models


app = FastAPI(title ="Intern-Veri")

Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {
        "message":"JSON running "
    }