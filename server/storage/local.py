from pathlib import Path
from storage.base import StorageBackend

UPLOAD_DIR = Path("uploads/pdfs")


class LocalStorage(StorageBackend):

    def save(self, key: str, data: bytes) -> None:
        UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        (UPLOAD_DIR / key).write_bytes(data)

    def read(self, key: str) -> bytes:
        return (UPLOAD_DIR / key).read_bytes()
