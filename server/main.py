from fastapi import FastAPI, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from api.routes.cards import router as cards_router
#from api.routes.users import router as users_router
from api.routes.decks import router as decks_router
from api.routes.notes import router as notes_router
from api.routes.tags import router as tags_router
from api.routes.progress import router as progress_router
from api.routes.review_logs import router as review_logs_router
from api.routes.schedule import router as schedule_router
from api.routes.pdfs import router as pdfs_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

api_router = APIRouter(prefix='/api')

#api_router.include_router(users_router)
api_router.include_router(decks_router)
api_router.include_router(notes_router)
api_router.include_router(cards_router)
api_router.include_router(tags_router)
api_router.include_router(progress_router)
api_router.include_router(review_logs_router)
api_router.include_router(schedule_router)
api_router.include_router(pdfs_router)

app.include_router(api_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

