
def basic_prompt(word: str):
    return {
        "system": f"""You are an expert English-to-French translator and language teacher.
                    Your goal is to help with vocabulary learning by providing clear, accurate, and concise information suitable for flashcards (e.g. Anki)""",
        "content": 
            f"""Translate the English word "{word}" into French."""

            """
            Return your answer strictly in string easily serialable to valid JSON using the following structure:

            {
                "french_translations": [],
                "context": "",
                "synonyms": [],
                "example": {
                    "en": "",
                    "fr": ""
                }
            }

            Guidelines:
            - Provide 1–2 main French translations (most common meanings only).
            - Context: briefly explain when/how the word is used (1 main usage; 2 only if meanings are clearly distinct).
            - Synonyms: 2–3 English synonyms, relevant to the main meaning.
            - Example: one natural English sentence + its accurate French translation.
            - Keep the content concise, clear, and learner-friendly.
            - Do not include any text outside the JSON."""
        
}

def cloze_prompt(word: str):
    return {
        "system": f"""You are an expert English linguist and language teacher specializing in advanced (C1) learners.
                    You create high-quality Anki Cloze Deletion cards that focus on natural usage, collocations, and nuanced meaning.""",
        "content": 
            f"""For the English word "{word}", generate content for an Anki Cloze Deletion card."""

            """
            Return your answer strictly in easily serialable to valid JSON using the structure below:

            {
            "target_word": "",
            "cloze_sentence_en": "",
            "translation_fr": "",
            "context_note": "",
            "synonyms": [],
            "register": ""
            }

            Guidelines:
            - The cloze sentence must sound natural and advanced (C1 level), similar to educated native usage.
            - Use ONE cloze deletion only: {{c1::target_word}}.
            - Prefer abstract, professional, or idiomatic contexts when possible.
            - Avoid overly simple or childlike sentences.
            - The sentence should highlight a typical collocation or nuanced use of the word.
            - Translation should be accurate and natural in French, not literal.
            - Context_note: briefly explain the nuance or typical usage (max 1 sentence).
            - Synonyms: 2–3 English synonyms that fit the same register.
            - Register: specify one (neutral / formal / informal / academic).
            - Do not include any text outside the JSON."""
}

def prompt_to_generate_deck_from_theme(input_prompt: dict):
    return f"""
        # ADAPTIVE FLASHCARD SYSTEM

        ## Role
        Expert in Anki pedagogical engineering.

        ## Inputs
        - Context: {input_prompt['context']}
        - Objective: {input_prompt['objective']}
        - Count: {input_prompt['count']}

        ---

        ## INSTRUCTIONS

        1. **Scale**: Create 5 mastery levels adapted to the subject
        2. **Profile**: Analyze the context → deduce current level (1-5)
        3. **Objective**: Analyze the objective → deduce target level (1-5)
        4. **Deck**: Generate {input_prompt['count']} cards
        - 25% current level (consolidation)
        - 75% target level (learning)

        ## Card rules
        - Answer: max 8 words, no parentheses
        - Verifiable facts only
        - 1 card = 1 piece of information (atomicity)
        - Vary formats: Where..., True or False, Complete..., What...

        ---

        ## OUTPUT

        Valid JSON only, no text before or after:
        ```json
        {{
        "meta": {{
            "name": "string",
            "description": "string",
            "context": "string",
            "objective": "string"
        }},
        "scale": [
            {{ "level": 1, "label": "string", "description": "string" }},
            {{ "level": 2, "label": "string", "description": "string" }},
            {{ "level": 3, "label": "string", "description": "string" }},
            {{ "level": 4, "label": "string", "description": "string" }},
            {{ "level": 5, "label": "string", "description": "string" }}
        ],
        "profile": {{
            "current_level": 1-5,
            "justification": "string"
        }},
        "objective": {{
            "target_level": 1-5,
            "justification": "string"
        }},
        "deck": [
            {{ "question": "string", "answer": "string" }}
        ]
        }}
        ```
    """
