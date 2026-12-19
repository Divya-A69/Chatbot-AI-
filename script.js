
const input = document.getElementById("userInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

function addMessage(text, sender) {

    const message = document.createElement("div");
    message.className = `message ${sender}`;

    if (sender === "bot") {
        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "N";
        message.appendChild(avatar);
    }

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = text;

    message.appendChild(content);
    messages.appendChild(message);

    document.getElementById("chatArea").scrollTop =
    document.getElementById("chatArea").scrollHeight;
}

function getBotReply(message) {

    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
        return "Hello! Welcome to NEXA AI. How can I help you today?";
    }

    else if (text.includes("your name") || text.includes("who are you")) {
        return "I am NEXA AI, your personal chatbot assistant.";
    }

    else if (text.includes("artificial intelligence") || text === "ai" || text.includes("what is ai")) {
        return "Artificial Intelligence (AI) is a technology that enables computers to perform tasks that normally require human intelligence, such as learning, problem-solving and decision-making.";
    }

    else if (text.includes("python")) {
        return "Python is a popular programming language. It is used in web development, artificial intelligence, machine learning and data science.";
    }

    else if (text.includes("javascript")) {
        return "JavaScript is a programming language used to make websites interactive and dynamic.";
    }

    else if (text.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to create the structure of web pages.";
    }

    else if (text.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It is used to style websites with colors, layouts, fonts and animations.";
    }

    else if (text.includes("project")) {
        return "Here are some mini project ideas:\n1. AI Chatbot\n2. Weather Application\n3. Student Management System\n4. Online Quiz Application\n5. To-Do List Application.";
    }

    else if (text.includes("fun fact")) {
        return "Fun fact: The first computer programmer is widely recognized as Ada Lovelace!";
    }

    else if (text.includes("help")) {
        return "I can answer basic questions about programming, technology, AI and mini projects. Try asking me something!";
    }

    else if (text.includes("thank")) {
        return "You're welcome! Happy to help you.";
    }

    else if (text.includes("bye")) {
        return "Goodbye! Have a wonderful day. Come back anytime!";
    }

    else {
        return "Sorry, I don't have an answer for that question yet. Try asking about AI, Python, JavaScript, HTML, CSS or project ideas.";
    }
}

function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    welcome.style.display = "none";

    addMessage(message, "user");

    input.value = "";
    input.style.height = "auto";

    const reply = getBotReply(message);

    setTimeout(function() {
        addMessage(reply, "bot");
    }, 500);
}

function suggest(message) {
    input.value = message;
    sendMessage();
}

function clearChat() {
    messages.innerHTML = "";
    welcome.style.display = "block";
    input.value = "";
    input.focus();
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

input.addEventListener("input", function() {
    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";
});
