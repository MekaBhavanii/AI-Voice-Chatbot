import pyttsx3

engine = pyttsx3.init()

def speak_text(text: str):
    engine.say(text)
    engine.runAndWait()