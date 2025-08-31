// Sidebar Menu Data
const menu = {
  "MAIN MENU": [
    { name: "Dashboard", icon: "📊" },
    { name: "Send or Requests", icon: "💸" },
    { name: "Convert", icon: "🔄" },
    { name: "Transactions", icon: "📑" },
    { name: "Buy or Sells", icon: "💰" },
  ],
  "NEWS & TRENDING": [
    { name: "News", icon: "📰" },
    { name: "Market", icon: "📈" },
    { name: "Trending", icon: "🔥" },
  ],
  "ACCOUNTS & SETTINGS": [
    { name: "Account", icon: "👤" },
    { name: "Tools", icon: "🛠️" },
  ]
};

// Create Sidebar
const sidebar = document.createElement("div");
sidebar.style.width = "250px";
sidebar.style.height = "100vh";
sidebar.style.background = "#111";
sidebar.style.color = "#fff";
sidebar.style.fontFamily = "Arial, sans-serif";
sidebar.style.padding = "20px";
sidebar.style.overflowY = "auto";

// Add sections
for (let section in menu) {
  let sectionTitle = document.createElement("h4");
  sectionTitle.textContent = section;
  sectionTitle.style.color = "gray";
  sectionTitle.style.marginTop = "20px";
  sectionTitle.style.fontSize = "12px";
  sidebar.appendChild(sectionTitle);

  menu[section].forEach(item => {
    let btn = document.createElement("div");
    btn.textContent = `${item.icon} ${item.name}`;
    btn.style.padding = "10px";
    btn.style.cursor = "pointer";
    btn.style.borderRadius = "8px";

    btn.addEventListener("mouseenter", () => {
      btn.style.background = "#222";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "transparent";
    });

    sidebar.appendChild(btn);
  });
}

// Attach sidebar to body
document.body.style.margin = "0";
document.body.appendChild(sidebar);
