from anthropic import Anthropic
from pydantic import BaseModel
from typing import List
from dotenv import load_dotenv
from ai.prompts import basic_prompt
import json

load_dotenv()
client = Anthropic()  

class CardContent(BaseModel):
    french_translations: List[str]
    context: str
    synonyms: List[str]
    example: dict
    model_config = {"from_attributes": True}


def generate_card_content_from_word(input_word: str) -> CardContent:
    prompt = basic_prompt(input_word)
    message = client.messages.create(
        model="claude-sonnet-4-5",
        max_tokens=1024,
        system=prompt["system"],
        messages=[{
            "role": "user",
            "content": prompt["content"]
        }]
    )
    response = message.content[0].text
    clean = response.strip().removeprefix("```json").removesuffix("```").strip()
    
    # Convertir en dict puis valider
    data = json.loads(clean)
    return CardContent.model_validate(data)