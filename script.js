function sendMessage() {
    const userInput = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    chatBox.innerHTML += `
        <div class="user-message">
            ${message}
        </div>
    `;

    // Clear input field
    userInput.value = "";

    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;

    // Send message to Flask backend
    fetch("/get", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {
        // Display bot response
        chatBox.innerHTML += `
            <div class="bot-message">
                ${data.response}
            </div>
        `;

        // Scroll to bottom again
        chatBox.scrollTop = chatBox.scrollHeight;
    })
    .catch(error => {
        console.error("Error:", error);
        chatBox.innerHTML += `
            <div class="bot-message">
                Sorry, something went wrong.
            </div>
        `;
    });
}

// Send message when Enter key is pressed
document.getElementById("user-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});