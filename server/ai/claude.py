import json
from dotenv import load_dotenv
from typing import List
from pydantic import BaseModel
from anthropic import Anthropic
from ai.prompts import basic_prompt, prompt_to_generate_deck_from_theme
from database.schemas.prompt.deck import DeckPromptResponse

load_dotenv()
client = Anthropic()  

class CardContent(BaseModel):
    french_translations: List[str]
    context: str
    synonyms: List[str]
    example: dict
    model_config = {"from_attributes": True}


def create_card_AI_generated(input_word: str) -> CardContent:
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
    
    data = json.loads(clean)
    return CardContent.model_validate(data)

def generate_deck_from_prompt(input_prompt: dict) -> DeckPromptResponse:
    prompt_content = prompt_to_generate_deck_from_theme(input_prompt)

    message = client.messages.create(
        model="claude-sonnet-4-5",
        max_tokens=4096,
        messages=[{
            "role": "user",
            "content": prompt_content
        }]
    )
    response = message.content[0].text
    clean = response.strip().removeprefix("```json").removesuffix("```").strip()

    data = json.loads(clean)
    return DeckPromptResponse.model_validate(data)