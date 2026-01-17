/* TYPING EFFECT */
const roles = [
  "an Engineer",
  "a Graphics Designer",
  "a Video Editor",
  "a Virtual Assistant"
];

let r = 0;
let c = 0;
let isDeleting = false;

const typing = document.querySelector(".dynamic-text");

function typeEffect() {
  const current = roles[r];

  if (!isDeleting) {
    typing.textContent = current.substring(0, c + 1);
    c++;

    if (c === current.length) {
      setTimeout(() => (isDeleting = true), 800);
    }
  } else {
    typing.textContent = current.substring(0, c - 1);
    c--;

    if (c === 0) {
      isDeleting = false;
      r = (r + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 20 : 40);
}

typeEffect();


/* THEME TOGGLE */
// Restore theme preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.classList.toggle("dark", savedTheme === "dark");
}

const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Save preference
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});


/* SLIDE-IN ANIMATIONS */
const animated = document.querySelectorAll(
  ".animate-left, .animate-right, .animate-top, .animate-bottom"
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

animated.forEach(el => observer.observe(el));


/* DATE AND TIME */
function updateDateTime() {
  const container = document.getElementById("navDateTime");
  if (!container) return;

  const dateEl = container.querySelector(".date-text");
  const timeEl = container.querySelector(".time-text");

  const now = new Date();

  dateEl.textContent = now.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  timeEl.textContent = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

updateDateTime();
setInterval(updateDateTime, 1000);


/* SKILL BAR ANIMATION */
const skillSection = document.querySelector("#skills");
const bars = document.querySelectorAll(".fill");

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      bars.forEach(bar => {
        bar.style.width = bar.dataset.width + "%";
      });
    }
  });
}, { threshold: 0.4 });

skillObserver.observe(skillSection);



/* SERVICE CARD MODAL PLAYLISTS */
const modal = document.getElementById("mediaModal");
const modalVideo = document.getElementById("modalVideo");
const modalImage = document.getElementById("modalImage");
const closeBtn = modal.querySelector(".close-modal");
const modalMediaContainer = modal.querySelector(".modal-media");

// Close modal
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function closeModal() {
  modal.style.display = "none";
  modalVideo.pause();
  modalVideo.src = "";
  modalImage.src = "";
  // remove iframe if any
  const iframe = modalMediaContainer.querySelector("iframe");
  if (iframe) iframe.remove();
}

// Open modal on service card click
document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("click", () => {
    const service = card.dataset.service;
    modal.style.display = "flex";

    // hide all playlist groups
    document.querySelectorAll(".playlist-group").forEach(g => g.style.display = "none");

    // show the relevant playlist
    const activeGroup = document.querySelector(`.playlist-group[data-playlist="${service}"]`);
    if (!activeGroup) return;
    activeGroup.style.display = "block";

    // attach click listeners dynamically for all items in this group
    activeGroup.querySelectorAll(".playlist-item").forEach(item => {
      item.onclick = () => playItem(item);
    });

    // autoplay first item
    const firstItem = activeGroup.querySelector(".playlist-item");
    if (firstItem) playItem(firstItem);
  });
});

// Play a playlist item
function playItem(item) {
  const group = item.closest(".playlist-group");

  // highlight active
  group.querySelectorAll(".playlist-item").forEach(i => i.classList.remove("active"));
  item.classList.add("active");

  const src = item.dataset.src;
  
  // hide all
  modalVideo.pause();
  modalVideo.style.display = "none";
  modalVideo.src = "";

  modalImage.style.display = "none";
  modalImage.src = "";

  // remove previous iframe
  const prevIframe = modalMediaContainer.querySelector("iframe");
  if (prevIframe) prevIframe.remove();

  const type = detectMediaType(src);

  if (type === "mp4") {
    modalVideo.style.display = "block";
    modalVideo.src = src;
    modalVideo.play();
  } else if (type === "image") {
    modalImage.style.display = "block";
    modalImage.src = src;
  } else if (type === "youtube" || type === "facebook") {
    const iframe = document.createElement("iframe");
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "none";
    iframe.src = convertEmbedURL(src, type);
    iframe.allow = "autoplay; encrypted-media";
    modalMediaContainer.appendChild(iframe);
  }
}

// detect media type
function detectMediaType(url) {
  url = url.toLowerCase();
  if (url.endsWith(".mp4")) return "mp4";
  if (url.match(/\.(jpg|jpeg|png|gif)$/)) return "image";
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("facebook.com")) return "facebook";
  return "mp4";
}

// convert to embed URL
function convertEmbedURL(url, type) {
  if (type === "youtube") {
    let id;
    if (url.includes("youtu.be/")) id = url.split("youtu.be/")[1].split(/[?&]/)[0];
    else id = new URL(url).searchParams.get("v");
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  if (type === "facebook") {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&autoplay=1`;
  }
  return url;
}


	

/* SEE MORE TOGGLE */
const seeMoreBtn = document.getElementById("seeMoreBtn");
const hiddenCards = document.querySelectorAll(".service-card.is-hidden");

let expanded = false;

seeMoreBtn.addEventListener("click", () => {
  expanded = !expanded;

  hiddenCards.forEach(card => {
    card.style.display = expanded ? "block" : "none";
  });

  seeMoreBtn.textContent = expanded ? "See less" : "See more";
});




/* CHATBOT */
const chatToggle = document.getElementById("chatToggle");
const chatbot = document.getElementById("chatbot");
const chatClose = document.getElementById("chatClose");
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");

// Toggle chatbot open/close
chatToggle.onclick = () => {
  chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
};
chatClose.onclick = () => chatbot.style.display = "none";

// Send message
chatSend.onclick = sendMessage;
chatInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

// Load history only if <24h old
const lastSaved = localStorage.getItem("chatSavedTime");
if (lastSaved && Date.now() - lastSaved < 24 * 60 * 60 * 1000) {
  chatBody.innerHTML = localStorage.getItem("chatHistory") || "";
} else {
  localStorage.removeItem("chatHistory");
  localStorage.setItem("chatSavedTime", Date.now());
}

// Send FAQ button
document.querySelectorAll(".chat-faq button").forEach(btn => {
  btn.addEventListener("click", () => {
    const question = btn.dataset.faq;
    append("user-msg", question);
    setTimeout(() => typeReply(getReply(question)), 400);
  });
});

// Functions
function sendMessage() {
  const msg = chatInput.value.trim();
  if (!msg) return;

  append("user-msg", msg);
  chatInput.value = "";

  setTimeout(() => typeReply(getReply(msg)), 600);
}

function append(cls, text) {
  const div = document.createElement("div");
  div.className = cls;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
  saveHistory();
}

function typeReply(text) {
  const div = document.createElement("div");
  div.className = "bot-msg";
  chatBody.appendChild(div);

  let i = 0;
  const t = setInterval(() => {
    div.textContent += text[i++];
    chatBody.scrollTop = chatBody.scrollHeight;
    if (i >= text.length) {
      clearInterval(t);
      saveHistory();
    }
  }, 25);
}

function saveHistory() {
  localStorage.setItem("chatHistory", chatBody.innerHTML);
  localStorage.setItem("chatSavedTime", Date.now());
}

// Basic reply logic
function getReply(msg) {
  msg = msg.toLowerCase();

  if (/country|location|where/.test(msg)) return "I am in the Philippines but I do remote work for my services.";
  if (/video|edit/.test(msg)) return "Yes! I edit reels, promos, and social media videos. Check out 'Services' tab on my website ";
  if (/available/.test(msg)) return "I am currently open for remote part-time work around 7AM to 4PM EST";
  if (/contact|message|chat|connect/.test(msg)) return "You can reach me via the 'Contact' tab of this website.";
  if (/hi|hello|hey/.test(msg)) return "Hey there 😊.";
  if (/services|project|work/.test(msg)) return "Check out my works and services via the 'Services' tab of this website.";

  return "Sorry I'm not available. For further details, let's connect via the 'Contact' tab of this website.";
}


/* HAMBURGER MENU TOGGLE */
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("show-menu");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("show-menu");
  });
});
