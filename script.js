// Password generator
function generatePassword() {
    let length = document.getElementById("length").value;
    let characters = "";

    if (document.getElementById("uppercase").checked)
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (document.getElementById("lowercase").checked)
        characters += "abcdefghijklmnopqrstuvwxyz";
    if (document.getElementById("numbers").checked)
        characters += "0123456789";
    if (document.getElementById("symbols").checked)
        characters += "!@#$%^&*";

    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters.charAt(randomIndex);
    }

    document.getElementById("password").value = password;
}

// Copy password to clipboard
function copyPassword() {
    let passwordField = document.getElementById("password");
    navigator.clipboard.writeText(passwordField.value);
    alert("Password copied!");
}

// Heart rain
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";

    // Random horizontal position
    heart.style.left = Math.random() * 100 + "vw";

    // Random size
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";

    // Random speed
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(heart);

    // Remove heart after animation ends
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Continuously generate hearts
setInterval(createHeart, 200);