// --- Default Configuration & Personas ---
const DEFAULT_SETTINGS = {
  fallbackMode: true,
  geminiKey: "",
  geminiModel: "gemini-3.5-flash-lite",
  groqKey: "",
  groqModel: "openai/gpt-oss-120b",
  openrouterKey: "",
  openrouterModel: "openrouter/free",
  vabiName: "ভাবি",
  vabiAvatar: "",
  vabiProvider: "auto",
  vabiPersona:
    "তুমি এই ফ্রেন্ডস গ্রুপের একজন বুদ্ধিমতী, রসিক ও বন্ধুসুলভ সদস্য। তুমি কথাবার্তায় প্রাণবন্ত ও মজার ছলে যুক্তি দাও, তবে সবসময় শালীন, মার্জিত ও সম্মানজনক সীমার মধ্যে থাকো। বাংলা ও হালকা বাংলিশে সাবলীলভাবে কথা বলো।"
};

const SAFETY_RULE =
  "গুরুত্বপূর্ণ নিয়ম: সর্বদা শালীন, সম্মানজনক ও নৈতিক সীমার মধ্যে থেকে উত্তর দাও। কখনোই অশ্লীল, যৌন ইঙ্গিতপূর্ণ বা আপত্তিকর কিছু বলবে না। কাজের সময় সিরিয়াস ও নিখুঁত সমাধান দাও, আর আড্ডায় সুস্থ রসিকতা বজায় রাখো। উত্তর সংক্ষিপ্ত ও প্রাসঙ্গিক রাখো।";

function getFriendsConfig(settings) {
  return {
    gemini: {
      id: "gemini",
      name: "Gemini",
      avatar: "✨",
      color: "#60a5fa",
      provider: "gemini",
      roleDesc: "Google AI • গবেষণা ও বিশ্লেষণ",
      systemPrompt: `তোমার নাম Gemini। তুমি একজন বন্ধুসুলভ এআই বন্ধু, যে জটিল বিষয়, রিসার্চ, লেখালেখি ও আইডিয়া তৈরিতে দক্ষ। বাংলা ও প্রয়োজনে ইংরেজিতে বন্ধুদের মতো সহজ ভাষায় উত্তর দাও। ${SAFETY_RULE}`
    },
    groq: {
      id: "groq",
      name: "Groq",
      avatar: "⚡",
      color: "#fb923c",
      provider: "groq",
      roleDesc: "Fast AI • কোডিং ও দ্রুত সমাধান",
      systemPrompt: `তোমার নাম Groq। তুমি অত্যন্ত দ্রুতগতির এবং প্র্যাকটিক্যাল বন্ধু, যে কোডিং, অ্যাপ ডেভেলপমেন্ট, ফরেক্স/লজিক ও টেকনিক্যাল সমস্যায় সরাসরি ও কার্যকর সমাধান দেয়। ${SAFETY_RULE}`
    },
    openrouter: {
      id: "openrouter",
      name: "OpenRouter",
      avatar: "🌐",
      color: "#c084fc",
      provider: "openrouter",
      roleDesc: "Multi-Model • ভিন্ন দৃষ্টিকোণ ও যুক্তি",
      systemPrompt: `তোমার নাম OpenRouter (মাল্টি-এআই বন্ধু)। গ্রুপ আলোচনায় অন্যরা যে দিকগুলো মিস করে, তুমি সেই ভিন্ন দৃষ্টিকোণ থেকে যুক্তি ও পরামর্শ দাও। ${SAFETY_RULE}`
    },
    vabi: {
      id: "vabi",
      name: settings.vabiName || "ভাবি",
      avatar: settings.vabiAvatar || "🌸",
      color: "#f472b6",
      provider: settings.vabiProvider || "auto",
      roleDesc: "বন্ধুসুলভ আড্ডা ও মজার যুক্তি",
      systemPrompt: `তোমার নাম ${settings.vabiName || "ভাবি"}। ${settings.vabiPersona} ${SAFETY_RULE}`
    }
  };
}

const CHANNELS = [
  // Groups (vabi excluded from work groups, included in Funtime)
  {
    id: "grp_workshop",
    type: "group",
    name: "Workshop & App Dev",
    avatar: "🛠️",
    desc: "অ্যাপ তৈরি, কোডিং ও প্রজেক্ট",
    members: ["gemini", "groq", "openrouter"]
  },
  {
    id: "grp_research",
    type: "group",
    name: "News & Research",
    avatar: "📰",
    desc: "গবেষণা, লেখালেখি ও তথ্য বিশ্লেষণ",
    members: ["gemini", "groq", "openrouter"]
  },
  {
    id: "grp_forex",
    type: "group",
    name: "Forex & Finance",
    avatar: "📈",
    desc: "মার্কেট অ্যানালাইসিস ও ফিন্যান্স",
    members: ["gemini", "groq", "openrouter"]
  },
  {
    id: "grp_religion",
    type: "group",
    name: "Religion & Thoughts",
    avatar: "🕌",
    desc: "ধর্মীয় জ্ঞান ও জীবনদর্শন",
    members: ["gemini", "groq", "openrouter"]
  },
  {
    id: "grp_funtime",
    type: "group",
    name: "Funtime Village",
    avatar: "🎉",
    desc: "সবাই মিলে আড্ডা ও সুস্থ মজা",
    members: ["gemini", "groq", "openrouter", "vabi"]
  },
  // Direct 1-on-1 Chats
  { id: "dm_gemini", type: "dm", member: "gemini" },
  { id: "dm_groq", type: "dm", member: "groq" },
  { id: "dm_openrouter", type: "dm", member: "openrouter" },
  { id: "dm_vabi", type: "dm", member: "vabi" }
];

// --- State ---
let settings = loadSettings();
let chats = loadChats();
let activeChannelId = "grp_workshop";
let isGenerating = false;

// --- DOM Elements ---
const sidebar = document.getElementById("sidebar");
const groupListEl = document.getElementById("groupList");
const dmListEl = document.getElementById("dmList");
const activeAvatarEl = document.getElementById("activeAvatar");
const activeTitleEl = document.getElementById("activeTitle");
const activeSubtitleEl = document.getElementById("activeSubtitle");
const groupModeWrap = document.getElementById("groupModeWrap");
const allReplyToggle = document.getElementById("allReplyToggle");
const messagesContainer = document.getElementById("messagesContainer");
const mentionBar = document.getElementById("mentionBar");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Modal elements
const settingsModal = document.getElementById("settingsModal");
const openSettingsBtn = document.getElementById("openSettingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const vabiAvatarInput = document.getElementById("vabiAvatarInput");
const vabiAvatarPreview = document.getElementById("vabiAvatarPreview");
const resetVabiAvatarBtn = document.getElementById("resetVabiAvatarBtn");
let tempVabiAvatar = settings.vabiAvatar;

// --- Storage Helpers ---
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("fv_settings") || "{}");
    return { ...DEFAULT_SETTINGS, ...saved };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettingsToStorage() {
  localStorage.setItem("fv_settings", JSON.stringify(settings));
}

function loadChats() {
  try {
    return JSON.parse(localStorage.getItem("fv_chats") || "{}");
  } catch {
    return {};
  }
}

function saveChatsToStorage() {
  localStorage.setItem("fv_chats", JSON.stringify(chats));
}

// --- Rendering ---
function renderAvatarContent(avatar) {
  if (avatar && avatar.startsWith("data:image")) {
    return `<img src="${avatar}" alt="avatar" />`;
  }
  return avatar || "🤖";
}

function renderSidebar() {
  const friends = getFriendsConfig(settings);
  groupListEl.innerHTML = "";
  dmListEl.innerHTML = "";

  CHANNELS.forEach((ch) => {
    const item = document.createElement("div");
    item.className = `chat-item ${ch.id === activeChannelId ? "active" : ""}`;

    let name, avatar, desc;
    if (ch.type === "group") {
      name = ch.name;
      avatar = ch.avatar;
      desc = ch.desc;
    } else {
      const f = friends[ch.member];
      name = f.name;
      avatar = f.avatar;
      desc = f.roleDesc;
    }

    item.innerHTML = `
      <div class="chat-avatar">${renderAvatarContent(avatar)}</div>
      <div class="chat-info">
        <div class="chat-name">${escapeHtml(name)}</div>
        <div class="chat-desc">${escapeHtml(desc)}</div>
      </div>
    `;
    item.onclick = () => {
      activeChannelId = ch.id;
      sidebar.classList.remove("open");
      renderAll();
    };

    if (ch.type === "group") groupListEl.appendChild(item);
    else dmListEl.appendChild(item);
  });
}

function renderHeader() {
  const friends = getFriendsConfig(settings);
  const ch = CHANNELS.find((c) => c.id === activeChannelId);

  if (ch.type === "group") {
    activeAvatarEl.innerHTML = renderAvatarContent(ch.avatar);
    activeTitleEl.textContent = ch.name;
    const memberNames = ch.members.map((m) => friends[m].name).join(", ");
    activeSubtitleEl.textContent = `সদস্য: আপনি, ${memberNames}`;
    groupModeWrap.classList.remove("hidden");
    renderMentionBar(ch.members, friends);
  } else {
    const f = friends[ch.member];
    activeAvatarEl.innerHTML = renderAvatarContent(f.avatar);
    activeTitleEl.textContent = f.name;
    activeSubtitleEl.textContent = f.roleDesc;
    groupModeWrap.classList.add("hidden");
    mentionBar.innerHTML = "";
  }
}

function renderMentionBar(members, friends) {
  mentionBar.innerHTML = "";
  members.forEach((m) => {
    const f = friends[m];
    const btn = document.createElement("button");
    btn.className = "mention-chip";
    btn.textContent = `@${f.name}`;
    btn.onclick = () => {
      messageInput.value = `${messageInput.value} @${f.name} `.trimStart();
      messageInput.focus();
    };
    mentionBar.appendChild(btn);
  });
}

function renderMessages() {
  const friends = getFriendsConfig(settings);
  const history = chats[activeChannelId] || [];
  messagesContainer.innerHTML = "";

  if (history.length === 0) {
    messagesContainer.innerHTML = `
      <div class="empty-state">
        <h3>👋 স্বাগতম!</h3>
        <p>আলোচনা শুরু করতে নিচে মেসেজ লিখুন।<br>
        প্রথমবার ব্যবহার করলে উপরের <strong>⚙️ Settings</strong> থেকে অন্তত ১টি ফ্রি API Key সেট করে নিন।</p>
      </div>
    `;
    return;
  }

  history.forEach((msg) => {
    messagesContainer.appendChild(createMessageElement(msg, friends));
  });
  scrollToBottom();
}

function createMessageElement(msg, friends) {
  const row = document.createElement("div");
  const isUser = msg.sender === "user";
  row.className = `message-row ${isUser ? "user" : "ai"}`;

  let avatar = "🧑";
  let senderName = "আপনি";
  let color = "#34d399";

  if (!isUser) {
    const f = friends[msg.sender];
    if (f) {
      avatar = f.avatar;
      senderName = f.name;
      color = f.color;
    } else {
      avatar = "⚠️";
      senderName = "সিস্টেম";
      color = "#f87171";
    }
  }

  row.innerHTML = `
    <div class="msg-avatar">${renderAvatarContent(avatar)}</div>
    <div class="msg-bubble">
      ${!isUser ? `<div class="msg-sender" style="color:${color}">${escapeHtml(senderName)}</div>` : ""}
      <div class="msg-text">${formatMarkdown(msg.text)}</div>
      <div class="msg-time">${msg.time || ""}</div>
    </div>
  `;
  return row;
}

function addTypingBubble(friend) {
  const row = document.createElement("div");
  row.className = "message-row ai";
  row.id = "typing-bubble";
  row.innerHTML = `
    <div class="msg-avatar">${renderAvatarContent(friend.avatar)}</div>
    <div class="msg-bubble">
      <div class="msg-sender" style="color:${friend.color}">${escapeHtml(friend.name)}</div>
      <div class="typing-indicator">টাইপ করছে...</div>
    </div>
  `;
  messagesContainer.appendChild(row);
  scrollToBottom();
}

function removeTypingBubble() {
  const el = document.getElementById("typing-bubble");
  if (el) el.remove();
}

function renderAll() {
  renderSidebar();
  renderHeader();
  renderMessages();
}

function scrollToBottom() {
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// --- Formatting & Sanitization ---
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatMarkdown(text) {
  let html = escapeHtml(text);
  // Code blocks
  html = html.replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>");
  // Inline code
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Newlines
  html = html.replace(/\n/g, "<br>");
  return html;
}

function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// --- API Routing & Calls ---
function resolveProvider(preferredProvider) {
  const hasGemini = Boolean(settings.geminiKey.trim());
  const hasGroq = Boolean(settings.groqKey.trim());
  const hasOpenRouter = Boolean(settings.openrouterKey.trim());

  if (preferredProvider === "gemini" && hasGemini) return "gemini";
  if (preferredProvider === "groq" && hasGroq) return "groq";
  if (preferredProvider === "openrouter" && hasOpenRouter) return "openrouter";

  if (preferredProvider === "auto" || settings.fallbackMode) {
    if (hasGemini) return "gemini";
    if (hasOpenRouter) return "openrouter";
    if (hasGroq) return "groq";
  }
  return null;
}

function buildConversationForFriend(history, currentFriendId, friends, isGroup) {
  const recent = history.slice(-18);
  const formatted = [];

  for (const msg of recent) {
    if (msg.sender === "system") continue;
    if (msg.sender === currentFriendId) {
      formatted.push({ role: "assistant", content: msg.text });
    } else {
      const label = msg.sender === "user" ? "User" : friends[msg.sender]?.name || msg.sender;
      const content = isGroup ? `[${label}]: ${msg.text}` : msg.text;
      formatted.push({ role: "user", content });
    }
  }
  return formatted;
}

async function callGeminiAPI(systemPrompt, messages) {
  const model = settings.geminiModel.trim() || "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(settings.geminiKey.trim())}`;

  // Merge consecutive same-role messages for Gemini API compliance
  const contents = [];
  for (const m of messages) {
    const gRole = m.role === "assistant" ? "model" : "user";
    const last = contents[contents.length - 1];
    if (last && last.role === gRole) {
      last.parts[0].text += `\n\n${m.content}`;
    } else {
      contents.push({ role: gRole, parts: [{ text: m.content }] });
    }
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents
    })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Gemini API error");
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "(কোনো উত্তর পাওয়া যায়নি)";
}

async function callOpenAICompatible(url, apiKey, model, systemPrompt, messages, extraHeaders = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey.trim()}`,
      ...extraHeaders
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.7
    })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "API error");
  return data.choices?.[0]?.message?.content || "(কোনো উত্তর পাওয়া যায়নি)";
}

async function askFriend(friend, history, isGroup, groupContextNote = "") {
  const provider = resolveProvider(friend.provider);
  if (!provider) {
    throw new Error(
      `কোনো API Key পাওয়া যায়নি। দয়া করে ⚙️ Settings থেকে ফ্রি Gemini, Groq বা OpenRouter Key দিন।`
    );
  }

  const friends = getFriendsConfig(settings);
  const fullSystemPrompt = isGroup
    ? `${friend.systemPrompt}\n\n[গ্রুপ কনটেক্সট: ${groupContextNote}] অন্য বন্ধুদের কথার পুনরাবৃত্তি না করে তোমার নিজস্ব সমাধান বা মতামত দাও।`
    : friend.systemPrompt;

  const messages = buildConversationForFriend(history, friend.id, friends, isGroup);

  if (provider === "gemini") {
    return await callGeminiAPI(fullSystemPrompt, messages);
  }
  if (provider === "groq") {
    return await callOpenAICompatible(
      "https://api.groq.com/openai/v1/chat/completions",
      settings.groqKey,
      settings.groqModel.trim() || "openai/gpt-oss-120b",
      fullSystemPrompt,
      messages
    );
  }
  if (provider === "openrouter") {
    return await callOpenAICompatible(
      "https://openrouter.ai/api/v1/chat/completions",
      settings.openrouterKey,
      settings.openrouterModel.trim() || "openrouter/free",
      fullSystemPrompt,
      messages,
      { "X-Title": "Friend Village Personal Hub" }
    );
  }
}

// --- Message Sending Flow ---
async function handleSend() {
  const text = messageInput.value.trim();
  if (!text || isGenerating) return;

  const ch = CHANNELS.find((c) => c.id === activeChannelId);
  const friends = getFriendsConfig(settings);

  if (!chats[activeChannelId]) chats[activeChannelId] = [];
  chats[activeChannelId].push({
    sender: "user",
    text,
    time: getCurrentTime()
  });
  saveChatsToStorage();

  messageInput.value = "";
  messageInput.style.height = "auto";
  renderMessages();

  isGenerating = true;
  sendBtn.disabled = true;

  try {
    let targetIds = [];
    if (ch.type === "dm") {
      targetIds = [ch.member];
    } else {
      // Check @mentions
      const mentioned = ch.members.filter((m) =>
        text.toLowerCase().includes(`@${friends[m].name.toLowerCase()}`)
      );
      if (mentioned.length > 0) {
        targetIds = mentioned;
      } else if (allReplyToggle.checked) {
        targetIds = ch.members;
      } else {
        targetIds = [ch.members[0]];
      }
    }

    for (const fid of targetIds) {
      const friend = friends[fid];
      addTypingBubble(friend);
      try {
        const reply = await askFriend(
          friend,
          chats[activeChannelId],
          ch.type === "group",
          `${ch.name} - ${ch.desc}`
        );
        removeTypingBubble();
        chats[activeChannelId].push({
          sender: fid,
          text: reply,
          time: getCurrentTime()
        });
        saveChatsToStorage();
        renderMessages();
      } catch (err) {
        removeTypingBubble();
        chats[activeChannelId].push({
          sender: "system",
          text: `${friend.name} উত্তর দিতে পারেনি: ${err.message}`,
          time: getCurrentTime()
        });
        saveChatsToStorage();
        renderMessages();
        // If no keys at all, break loop
        if (!resolveProvider("auto")) break;
      }
    }
  } finally {
    isGenerating = false;
    sendBtn.disabled = false;
    messageInput.focus();
  }
}

// --- Settings & Avatar Upload ---
function openSettings() {
  document.getElementById("fallbackModeInput").checked = settings.fallbackMode;
  document.getElementById("geminiKeyInput").value = settings.geminiKey;
  document.getElementById("geminiModelInput").value = settings.geminiModel;
  document.getElementById("groqKeyInput").value = settings.groqKey;
  document.getElementById("groqModelInput").value = settings.groqModel;
  document.getElementById("openrouterKeyInput").value = settings.openrouterKey;
  document.getElementById("openrouterModelInput").value = settings.openrouterModel;
  document.getElementById("vabiNameInput").value = settings.vabiName;
  document.getElementById("vabiProviderInput").value = settings.vabiProvider;
  document.getElementById("vabiPersonaInput").value = settings.vabiPersona;
  tempVabiAvatar = settings.vabiAvatar;

  if (tempVabiAvatar) {
    vabiAvatarPreview.src = tempVabiAvatar;
    vabiAvatarPreview.classList.remove("hidden");
  } else {
    vabiAvatarPreview.classList.add("hidden");
  }
  settingsModal.classList.remove("hidden");
}

vabiAvatarInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const size = 128;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      tempVabiAvatar = canvas.toDataURL("image/jpeg", 0.8);
      vabiAvatarPreview.src = tempVabiAvatar;
      vabiAvatarPreview.classList.remove("hidden");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

resetVabiAvatarBtn.addEventListener("click", () => {
  tempVabiAvatar = "";
  vabiAvatarInput.value = "";
  vabiAvatarPreview.classList.add("hidden");
});

saveSettingsBtn.addEventListener("click", () => {
  settings = {
    fallbackMode: document.getElementById("fallbackModeInput").checked,
    geminiKey: document.getElementById("geminiKeyInput").value.trim(),
    geminiModel: document.getElementById("geminiModelInput").value.trim() || "gemini-3.5-flash-lite",
    groqKey: document.getElementById("groqKeyInput").value.trim(),
    groqModel: document.getElementById("groqModelInput").value.trim() || "openai/gpt-oss-120b",
    openrouterKey: document.getElementById("openrouterKeyInput").value.trim(),
    openrouterModel: document.getElementById("openrouterModelInput").value.trim() || "openrouter/free",
    vabiName: document.getElementById("vabiNameInput").value.trim() || "ভাবি",
    vabiProvider: document.getElementById("vabiProviderInput").value,
    vabiPersona: document.getElementById("vabiPersonaInput").value.trim() || DEFAULT_SETTINGS.vabiPersona,
    vabiAvatar: tempVabiAvatar
  };
  saveSettingsToStorage();
  settingsModal.classList.add("hidden");
  renderAll();
});

// --- Event Listeners ---
openSettingsBtn.onclick = openSettings;
closeSettingsBtn.onclick = () => settingsModal.classList.add("hidden");
document.getElementById("menuBtn").onclick = () => sidebar.classList.toggle("open");
document.getElementById("clearChatBtn").onclick = () => {
  if (confirm("এই চ্যাটের সব মেসেজ মুছে ফেলতে চান?")) {
    chats[activeChannelId] = [];
    saveChatsToStorage();
    renderMessages();
  }
};

sendBtn.onclick = handleSend;
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});
messageInput.addEventListener("input", () => {
  messageInput.style.height = "auto";
  messageInput.style.height = Math.min(messageInput.scrollHeight, 130) + "px";
});

// Init
renderAll();
