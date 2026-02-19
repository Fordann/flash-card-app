from abc import ABC, abstractmethod


class StorageBackend(ABC):

    @abstractmethod
    def save(self, key: str, data: bytes) -> None: ...

    @abstractmethod
    def read(self, key: str) -> bytes: ...
