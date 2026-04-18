// Speech Recognition setup
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.lang = 'en-US';

// Start listening
function startListening() {
    recognition.start();
}

// When speech is recognized
recognition.onresult = function(event) {
    let text = event.results[0][0].transcript;

    // Show user input
    document.getElementById("userText").innerText = "You: " + text;

    // Send to backend
    fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: text })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Backend Response:", data);  // 🔥 DEBUG LINE

        let reply = data.reply;

        // Show bot response
        document.getElementById("botReply").innerText = "Bot: " + reply;

        // Speak response
        speak(reply);
    })
    .catch(error => {
        console.error("Error:", error);
    });
};

// Text-to-Speech function
function speak(text) {
    // Stop previous speech if any
    window.speechSynthesis.cancel();

    let speech = new SpeechSynthesisUtterance(text);

    speech.lang = 'en-US';
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}