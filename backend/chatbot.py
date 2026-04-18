import requests

def get_chatbot_response(user_message: str) -> str:
    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "tinyllama",
                "prompt": user_message,
                "stream": False
            }
        )

        result = response.json()
        return result["response"]

    except Exception as e:
        print("Error:", e)
        return "Sorry, I couldn't process that."