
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