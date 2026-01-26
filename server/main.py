from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes.cards import router as cards_router
from api.routes.users import router as users_router
from api.routes.decks import router as decks_router
from api.routes.notes import router as notes_router
from api.routes.tags import router as tags_router
from api.routes.progress import router as progress_router
from api.routes.review_logs import router as review_logs_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users_router)
app.include_router(decks_router)
app.include_router(notes_router)
app.include_router(cards_router)
app.include_router(tags_router)
app.include_router(progress_router)
app.include_router(review_logs_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

