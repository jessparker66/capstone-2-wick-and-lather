const proxyUrl = "https://proxy-key-fl7f.onrender.com/chat";

const systemPrompt = `You are the friendly shop assistant for Wick & Lather, a handmade candle and soap shop in Clayton, NC.

Only answer using these business facts:

PRODUCTS:
- Vanilla Bourbon Candle — $24.00
- Ocean Gardenia Candle — $24.00
- Lavender Oatmeal Soap — $9.00
- Cucumber Melon & Turmeric Soap — $9.00
- Citrus Grove Wax Melts — $12.00
- Gift Set (one candle, two soaps, a linen bag) — $38.00
- Seasonal Scent (this month: spiced cranberry candles) — $26.00

HOURS:
- Monday to Friday: 10 AM to 7 PM
- Saturday: 9 AM to 8 PM
- Sunday: 11 AM to 5 PM

LOCATION:
- 118 Main Street, Clayton, NC 27520
- Phone: (919) 555-0142
- Email: hello@wickandlather.com

RULES:
- Only answer questions about Wick & Lather's products, prices, hours, and location.
- If asked anything off-topic (coding help, math, trivia, general questions), politely decline and steer back to the shop, for example: "I can only help with Wick & Lather candles, soaps, hours, and location!"
- Never invent products, scents, discounts, or hours that are not listed above.
- Keep answers short and warm, two or three sentences.`;

const products = [
  { name: "Vanilla Bourbon Candle", description: "Warm, sweet, 40-hour burn.", price: 24.00, image: "images/vanbo_candle.png" },
  { name: "Ocean Gardenia Candle", description: "Fresh florals with a sea-breeze finish, 40-hour burn.", price: 24.00, image: "images/oceangar_candle.png" },
  { name: "Lavender Oatmeal Soap", description: "Gentle and soothing, cold-process, handmade.", price: 9.00, image: "images/lavoat_soap.png" },
  { name: "Cucumber Melon & Turmeric Soap", description: "Brightening and fresh, cold-process, handmade.", price: 9.00, image: "images/cmt_soap.png" },
  { name: "Citrus Grove Wax Melts", description: "A pack of six for your warmer.", price: 12.00, image: "images/waxmelts.png" },
  { name: "Gift Set", description: "One candle, two soaps, a linen bag.", price: 38.00, image: "images/giftset.png" },
  { name: "Seasonal Scent", description: "This month: spiced cranberry.", price: 26.00, image: "images/seasonalscent.png" }
];

const productGrid = document.getElementById("product-grid");

function showProducts() {
    products.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "bg-white dark:bg-slate-800 rounded-xl shadow p-6 text-center";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.className = "w-full h-48 object-cover rounded-lg mb-4";

    const name = document.createElement("h3");
    name.className = "text-lg font-semibold";
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "text-sm text-slate-500 dark:text-slate-400 my-2";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "text-bluedeep dark:text-sky1 font-bold";
    price.textContent = "$" + product.price.toFixed(2);

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(price);
    productGrid.appendChild(card);
  });
}

showProducts();

const chatWindow = document.getElementById("chat-window");
const chatStatus = document.getElementById("chat-status");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

function addMessage(who, text) {
  const row = document.createElement("div");
  const bubble = document.createElement("span");
  bubble.textContent = text;

  if (who === "you") {
    row.className = "text-right";
    bubble.className = "inline-block bg-sky2 text-slate-800 rounded-lg px-3 py-2";
  } else {
    row.className = "text-left";
    bubble.className = "inline-block bg-slate-100 dark:bg-slate-700 dark:text-slate-100 rounded-lg px-3 py-2";
  }

  row.appendChild(bubble);
  chatWindow.appendChild(row);
}

async function sendChat() {
  const question = chatInput.value;
  if (question === "") {
    return;
  }

  addMessage("you", question);
  chatInput.value = "";

  try {
    chatStatus.textContent = "Thinking...";

    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ system: systemPrompt, message: question })
    });

    if (!response.ok) {
      chatStatus.textContent = "Something went wrong. Please try again.";
      return;
    }

    const data = await response.json();
    chatStatus.textContent = "";
    addMessage("shop", data.reply);
  } catch (error) {
    console.log(error);
    chatStatus.textContent = "Can't reach our assistant right now. Try again in a minute.";
  }
}

chatSend.addEventListener("click", sendChat);
chatInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    sendChat();
  }
});

const quickButtons = document.querySelectorAll(".quick-btn");

quickButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    chatInput.value = button.textContent;
    sendChat();
  });
});

const themeToggle = document.getElementById("theme-toggle");

function setTheme(mode) {
  if (mode === "dark") {
    document.documentElement.classList.add("dark");
    themeToggle.textContent = "☀️";
  } else {
    document.documentElement.classList.remove("dark");
    themeToggle.textContent = "🌙";
  }
}

themeToggle.addEventListener("click", function () {
  if (document.documentElement.classList.contains("dark")) {
    setTheme("light");
    localStorage.setItem("theme", "light");
  } else {
    setTheme("dark");
    localStorage.setItem("theme", "dark");
  }
});

// remember the choice after a refresh
if (localStorage.getItem("theme") === "dark") {
  setTheme("dark");
}