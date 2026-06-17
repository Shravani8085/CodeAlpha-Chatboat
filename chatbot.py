import json
import random
import string

# Load intents
with open("intents.json", "r", encoding="utf-8") as file:
    data = json.load(file)

def clean_text(text):
    text = text.lower()
    text = text.translate(str.maketrans('', '', string.punctuation))
    return text

def get_response(user_input):
    user_input = clean_text(user_input)

    # Check each intent
    for intent in data["intents"]:
        for pattern in intent["patterns"]:
            pattern = clean_text(pattern)

            # Exact match
            if user_input == pattern:
                return random.choice(intent["responses"])

            # Pattern is fully contained in input
            if len(pattern.split()) > 1 and pattern in user_input:
                return random.choice(intent["responses"])

    # Default response
    return (
        "Sorry, I didn't understand that. "
        "Try asking about greetings, Python, AI, Flask, HTML, CSS, JavaScript, or chatbot features."
    )