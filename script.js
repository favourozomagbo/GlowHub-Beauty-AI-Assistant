const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const chatBox = document.getElementById("chatBox");

// Your Make webhook URL
const webhookURL = "/chat";

// Create a unique conversation ID
let conversationId = localStorage.getItem("glowhub_conversation_id");

if (!conversationId) {
    conversationId =
        "glowhub_customer_" +
        Date.now() +
        "_" +
        Math.random().toString(36).substring(2, 9);

    localStorage.setItem("glowhub_conversation_id", conversationId);
}


// Send when button is clicked
sendButton.addEventListener("click", sendMessage);


// Send when Enter is pressed
messageInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});


async function sendMessage() {

    const message = messageInput.value.trim();

    // Don't send an empty message
    if (message === "") {
        return;
    }


    // -----------------------------
    // DISPLAY USER MESSAGE
    // -----------------------------

    const userMessage = document.createElement("div");

    userMessage.classList.add(
        "d-flex",
        "justify-content-end",
        "mb-3"
    );

    const userBubble = document.createElement("div");

    userBubble.classList.add(
        "bg-purple",
        "text-white",
        "p-3",
        "rounded"
    );

    userBubble.textContent = message;

    userMessage.appendChild(userBubble);

    chatBox.appendChild(userMessage);


    // Clear input
    messageInput.value = "";


    // Scroll down
    chatBox.scrollTop = chatBox.scrollHeight;


    // Disable input while waiting
    sendButton.disabled = true;
    messageInput.disabled = true;


    try {

        // -----------------------------
        // SEND MESSAGE TO MAKE
        // -----------------------------

        const response = await fetch(webhookURL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                conversation_id: conversationId
            })
        });


        // Check response
        if (!response.ok) {
            throw new Error(
                "Make returned status: " + response.status
            );
        }


        // -----------------------------
        // GET JSON RESPONSE FROM MAKE
        // -----------------------------

        const reply = await response.text();
        console.log("Make response:", reply);
        
        // -----------------------------
        // DISPLAY BOT RESPONSE
        // -----------------------------

        const botMessage = document.createElement("div");

        botMessage.classList.add(
            "d-flex",
            "mb-3"
        );


        const botBubble = document.createElement("div");

        botBubble.classList.add(
            "bot-message",
            "p-3",
            "rounded"
        );


       const safeReply = reply.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[char]));


botBubble.innerHTML = safeReply
    .replace(
        /\[([^\]]+)\]\((mailto:[^)]+|https:\/\/[^)\s]+)\)/g,
        '<a href="$2" style="color:#7026b9;text-decoration:underline;font-weight:600;">$1</a>'
    )
    .replace(
        /(^|[^\[])Contact GlowHub Support(?!\])/g,
        '$1<a href="mailto:sfavour122@gmail.com" style="color:#7026b9;text-decoration:underline;font-weight:600;">Contact GlowHub Support</a>'
    )
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");

botMessage.appendChild(botBubble);
chatBox.appendChild(botMessage);


        // Scroll down
        chatBox.scrollTop = chatBox.scrollHeight;


    } catch (error) {

        console.error("Error:", error);


        // -----------------------------
        // DISPLAY ERROR
        // -----------------------------

        const errorMessage = document.createElement("div");

        errorMessage.classList.add(
            "d-flex",
            "mb-3"
        );


        const errorBubble = document.createElement("div");

        errorBubble.classList.add(
            "bot-message",
            "p-3",
            "rounded"
        );


        errorBubble.textContent =
            "Sorry, I'm having trouble connecting right now. Please try again.";


        errorMessage.appendChild(errorBubble);

        chatBox.appendChild(errorMessage);


        chatBox.scrollTop = chatBox.scrollHeight;

    }

    // -----------------------------
    // ENABLE INPUT AGAIN
    // -----------------------------

    sendButton.disabled = false;
    messageInput.disabled = false;

    messageInput.focus();

}