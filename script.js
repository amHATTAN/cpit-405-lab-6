// Cookie utilities
function getCookie(name) {
    const cookies = document.cookie.split("; ");
    for (const c of cookies) {
        const [key, value] = c.split("=");
        if (key === name) return value;
    }
    return null;
}

function setCookie(name, value, days = 7) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
}

function clearCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

// Elements
const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const clearAll = document.getElementById("clearAll");
const commentsSection = document.getElementById("commentsSection");

// State
let likes = parseInt(getCookie("likes")) || 0;
let dislikes = parseInt(getCookie("dislikes")) || 0;
let comments = JSON.parse(getCookie("comments") || "[]");

// Initialize
function init() {
    likeCount.textContent = likes;
    dislikeCount.textContent = dislikes;
    
    if (getCookie("voted")) {
        const voteType = getCookie("voteType");
        if (voteType === "like") {
            likeBtn.classList.add("voted");
        } else if (voteType === "dislike") {
            dislikeBtn.classList.add("voted");
        }
    }
    
    renderComments();
}

function renderComments() {
    commentsSection.innerHTML = "";
    
    if (comments.length === 0) {
        commentsSection.innerHTML = '<div class="empty-state">No comments yet. Be the first to share!</div>';
        return;
    }
    
    comments.forEach(text => addCommentToUI(text));
}

function addCommentToUI(text) {
    const box = document.createElement("div");
    box.classList.add("commentBox");
    box.textContent = text;
    commentsSection.appendChild(box);
}

function animateButton(btn) {
    btn.classList.add("animate");
    setTimeout(() => btn.classList.remove("animate"), 300);
}

function showNotification(message) {
    const existing = document.querySelector(".notification");
    if (existing) existing.remove();
    
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = "slideInRight 0.4s ease-out reverse";
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Event Listeners
likeBtn.addEventListener("click", () => {
    if (getCookie("voted")) {
        showNotification("You've already voted!");
        return;
    }
    
    likes++;
    likeCount.textContent = likes;
    setCookie("likes", likes);
    setCookie("voted", "true");
    setCookie("voteType", "like");
    
    likeBtn.classList.add("voted");
    animateButton(likeBtn);
    showNotification("Thanks for your feedback! 👍");
});

dislikeBtn.addEventListener("click", () => {
    if (getCookie("voted")) {
        showNotification("You've already voted!");
        return;
    }
    
    dislikes++;
    dislikeCount.textContent = dislikes;
    setCookie("dislikes", dislikes);
    setCookie("voted", "true");
    setCookie("voteType", "dislike");
    
    dislikeBtn.classList.add("voted");
    animateButton(dislikeBtn);
    showNotification("Thanks for your feedback! 👎");
});

submitComment.addEventListener("click", () => {
    const text = commentInput.value.trim();
    if (text === "") {
        showNotification("Please write a comment first!");
        commentInput.focus();
        return;
    }

    comments.push(text);
    setCookie("comments", JSON.stringify(comments));
    
    renderComments();
    commentInput.value = "";
    
    showNotification("Comment added successfully! 💬");
});

commentInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        submitComment.click();
    }
});

clearAll.addEventListener("click", () => {
    if (!confirm("Are you sure you want to clear all data? This action cannot be undone.")) {
        return;
    }
    
    clearCookie("likes");
    clearCookie("dislikes");
    clearCookie("comments");
    clearCookie("voted");
    clearCookie("voteType");

    likes = 0;
    dislikes = 0;
    comments = [];

    likeCount.textContent = 0;
    dislikeCount.textContent = 0;
    likeBtn.classList.remove("voted");
    dislikeBtn.classList.remove("voted");

    renderComments();
    showNotification("All data cleared! 🗑️");
});

// Initialize on load
init();