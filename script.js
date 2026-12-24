const STORAGE_KEY = "caio_natal_config_v1";
const MESSAGES_KEY = "caio_natal_messages_v1";

function svgDataUrl(bg1, bg2, label, accent = "#e7c26b") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    <circle cx="150" cy="120" r="6" fill="${accent}" opacity="0.8"/>
    <circle cx="670" cy="140" r="8" fill="#fff" opacity="0.55"/>
    <circle cx="400" cy="230" r="110" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="3"/>
    <text x="400" y="295" text-anchor="middle" fill="#fbf6ec" font-family="Georgia, serif" font-size="44">${label}</text>
    <text x="400" y="345" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="22">Lili &amp; Caio • Natal</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_CONFIG = {
  welcomeTitle: "Feliz Natal, Caio! 🎄",
  liliPass: "lili2026",
  letterParagraphs: [
    "Caio, neste Natal, eu queria te entregar algo diferente. Não é algo que você possa guardar em uma gaveta ou colocar debaixo da árvore, mas é uma pequena demonstração do carinho que tenho por você.",
    "Nossa amizade já tem uma história, lembranças e momentos que, de alguma forma, continuam fazendo parte de mim.",
    "Mesmo com o tempo, a distância e as mudanças da vida, existem pessoas que continuam sendo especiais. E você é uma delas.",
    "Sou grata por ter você na minha história, pelas conversas, pelas lembranças e por cada sorriso que, mesmo sem perceber, você já me proporcionou.",
    "Que seu Natal seja cheio de paz, felicidade, amor e motivos para sorrir. Que Deus cuide de você, ilumine seus caminhos e realize os desejos do seu coração.",
    "E nunca se esqueça: você é uma pessoa muito especial para mim."
  ],
  letterSign: "Com carinho, Lili. ❤️",
  aiPhotoUrl: svgDataUrl("#12392c", "#5c1421", "Lembrança em IA ✨"),
  aiCaption: '"Uma lembrança inventada pela tecnologia, mas feita com muito carinho. ❤️"',
  photos: [
    { id: "p1", category: "Destaque • Nós dois", featured: true, caption: "Nosso destaque de Natal ❤️", src: svgDataUrl("#0e3428", "#7d1726", "Lili & Caio") },
    { id: "p2", category: "Fotos do Caio", featured: false, caption: "Caio — adicione sua foto favorita aqui", src: svgDataUrl("#143c2f", "#091e17", "Caio") },
    { id: "p3", category: "Momentos Especiais", featured: false, caption: "Um momento que ficou guardado", src: svgDataUrl("#2c131c", "#0e2b22", "Momentos") },
    { id: "p4", category: "Espontâneas e Divertidas", featured: false, caption: "Risadas e boas histórias", src: svgDataUrl("#164233", "#4f1722", "Espontâneas") }
  ],
  cloud: {
    provider: "local",
    supabaseUrl: "",
    supabaseKey: "",
    firebaseDbUrl: ""
  }
};

const QUIZ_DATA = [
  {
    q: "1. Qual esporte faz parte de uma das lembranças da nossa amizade?",
    options: ["Vôlei", "Futebol", "Basquete"],
    correct: 0,
    ok: "Acertou! O vôlei faz parte das nossas lembranças. 🏐❤️",
    no: "Quase! A lembrança que mora aqui é o vôlei. ❤️"
  },
  {
    q: "2. Há quanto tempo nossas histórias se conhecem?",
    options: ["Alguns dias", "Alguns meses", "Vários anos"],
    correct: 2,
    ok: "Isso mesmo! São vários anos de história. ✨",
    no: "Nossas histórias vêm de bem mais longe — vários anos! 💫"
  },
  {
    q: "3. O que aconteceu em 2026 que foi especial para nossa amizade?",
    options: ["Voltamos a conversar um pouco.", "Nos conhecemos pela primeira vez.", "Esquecemos um do outro."],
    correct: 0,
    ok: "Exato! Foi muito bom voltar a conversar um pouquinho. 🎄",
    no: "Não foi nada disso... em 2026 nós voltamos a conversar um pouco. ❤️"
  },
  {
    q: "4. Qual foi a resposta que marcou meu coração quando te desejei feliz aniversário?",
    options: ['"Muito obrigado, meu bem, eu te amo muito ❤️❤️"', '"Obrigado!"', '"Depois conversamos."'],
    correct: 0,
    ok: "Essa resposta ficou guardada com muito carinho! ❤️❤️",
    no: 'A resposta que marcou foi: "Muito obrigado, meu bem, eu te amo muito ❤️❤️".'
  },
  {
    q: "5. Se eu pudesse escolher um presente que não custa dinheiro, o que seria?",
    options: ["Mais momentos e lembranças ao seu lado.", "Um presente caro.", "Uma viagem."],
    correct: 0,
    ok: "Exatamente isso! Mais momentos e lembranças ao seu lado. ✨",
    no: "O presente que eu escolheria seria: mais momentos e lembranças ao seu lado. ❤️"
  }
];

const ORNAMENTS = [
  { tag: "Enfeite 1 — Nossa amizade", text: '"Algumas pessoas chegam à nossa vida e acabam permanecendo nas lembranças por muito mais tempo do que imaginamos."' },
  { tag: "Enfeite 2 — O vôlei", text: '"Uma das coisas que fazem parte da nossa história. Engraçado como pequenos momentos podem se transformar em lembranças tão especiais."' },
  { tag: "Enfeite 3 — Nosso reencontro", text: '"Às vezes, a vida faz caminhos se cruzarem novamente. E foi bonito voltar a conversar um pouquinho com você."' },
  { tag: "Enfeite 4 — Seu aniversário", text: '"Eu queria que você soubesse o quanto é importante para mim. E sua resposta foi uma daquelas coisas que a gente guarda com carinho."' }
];

const SMILE_QUOTES = [
  "Ei, você! Não se esqueça de que é muito especial.",
  "Espero que hoje aconteça alguma coisa que faça você sorrir de verdade.",
  "Seja gentil consigo mesmo. Você merece coisas boas.",
  "Que Deus cuide dos seus passos, inclusive daqueles que ninguém vê.",
  "Mesmo nos dias difíceis, nunca deixe de acreditar nos dias melhores.",
  "Só passando para lembrar que alguém deseja muito a sua felicidade.",
  "Seu sorriso merece aparecer muitas e muitas vezes.",
  "Que nunca faltem motivos para agradecer e sonhos para realizar."
];

const PLAYLIST = [
  {
    title: "Me encontra (Versão Light)",
    artist: "Charlie Brown Jr. (Light)",
    cover: svgDataUrl("#143f31", "#5c1b29", "Me Encontra"),
    url: "https://open.spotify.com/search/Me%20encontra%20versao%20light"
  },
  {
    title: "Minha Vida - Rita Lee",
    artist: "Rita Lee",
    cover: svgDataUrl("#7a1929", "#13362a", "Rita Lee"),
    url: "https://open.spotify.com/search/Minha%20Vida%20Rita%20Lee"
  }
];

const WISHES = [
  "Que Deus proteja sua vida.",
  "Que seus sonhos se realizem.",
  "Que você tenha saúde e paz.",
  "Que nunca faltem pessoas verdadeiras ao seu lado.",
  "Que você encontre felicidade até nas pequenas coisas.",
  "Que seu futuro seja ainda mais bonito do que imagina."
];

const FINAL_PARAGRAPHS = [
  "Feliz Natal, Caio! ❤️",
  "Obrigada por fazer parte da minha história.",
  "Talvez você não tenha ideia de quantas vezes uma simples conversa sua já foi suficiente para melhorar meu dia.",
  "Espero que a vida seja generosa com você, que Deus esteja sempre ao seu lado e que você nunca perca esse seu jeito especial.",
  "Com muito carinho, Lili. 🎄❤️"
];

let config = loadConfig();
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizFinished = false;
let liliUnlocked = false;
let lastSmileIdx = 0;

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_CONFIG),
      ...parsed,
      cloud: { ...DEFAULT_CONFIG.cloud, ...(parsed.cloud || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

function saveConfig() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
}

/* Luzes e Neve */
function initFairyLights() {
  const wrap = document.getElementById("fairyLights");
  const colors = ["#e7c26b", "#ff4d6d", "#fff3c4", "#52d1a2"];
  for (let i = 0; i < 24; i++) {
    const bulb = document.createElement("span");
    bulb.className = "bulb";
    const c = colors[i % colors.length];
    bulb.style.background = c;
    bulb.style.boxShadow = `0 0 10px ${c}`;
    bulb.style.animationDelay = `${(i % 6) * 0.25}s`;
    wrap.appendChild(bulb);
  }
}

function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 75 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 2.8,
    s: 0.6 + Math.random() * 1.4,
    d: Math.random() * Math.PI * 2
  }));

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(251, 246, 236, 0.85)";
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.s;
      f.x += Math.sin(f.d) * 0.4;
      f.d += 0.01;
      if (f.y > h) {
        f.y = -6;
        f.x = Math.random() * w;
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* Tela Inicial */
function openGift() {
  const wrap = document.getElementById("giftTrigger");
  wrap.classList.add("opening");
  setTimeout(() => {
    document.getElementById("welcomeScreen").classList.add("hidden");
    document.getElementById("mainApp").classList.remove("hidden");
    renderFinalMessage();
  }, 620);
}

/* Renderizações */
function renderLetter() {
  const box = document.getElementById("letterContent");
  box.innerHTML = config.letterParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("") +
    `<p class="letter-sign">${escapeHtml(config.letterSign)}</p>`;
}

function renderAlbum() {
  const grid = document.getElementById("photoGrid");
  grid.innerHTML = "";
  config.photos.forEach((photo, idx) => {
    const card = document.createElement("article");
    card.className = `photo-card${photo.featured ? " featured" : ""}`;
    card.innerHTML = `
      <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" data-lightbox-src="${photo.src}" data-lightbox-caption="${escapeHtml(photo.caption)}" />
      <div class="photo-meta">
        <span class="photo-category">${escapeHtml(photo.category)}</span>
        <input type="text" class="photo-caption-input" value="${escapeHtml(photo.caption)}" aria-label="Legenda da foto" />
        <div class="photo-actions">
          <label class="btn-ghost file-label">
            Substituir
            <input type="file" accept="image/*" hidden class="replace-photo-input" />
          </label>
          <button type="button" class="btn-ghost remove-photo-btn">Remover</button>
        </div>
      </div>
    `;

    card.querySelector("img").addEventListener("click", (e) => {
      openLightbox(e.target.dataset.lightboxSrc, e.target.dataset.lightboxCaption);
    });

    card.querySelector(".photo-caption-input").addEventListener("change", (e) => {
      config.photos[idx].caption = e.target.value;
      saveConfig();
    });

    card.querySelector(".replace-photo-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      readFileAsDataUrl(file, (dataUrl) => {
        config.photos[idx].src = dataUrl;
        saveConfig();
        renderAlbum();
      });
    });

    card.querySelector(".remove-photo-btn").addEventListener("click", () => {
      config.photos.splice(idx, 1);
      saveConfig();
      renderAlbum();
    });

    grid.appendChild(card);
  });
}

function renderAiSection() {
  const img = document.getElementById("aiPhotoImg");
  img.src = config.aiPhotoUrl;
  document.getElementById("aiPhotoCaption").textContent = config.aiCaption;
  document.getElementById("aiPhotoStage").onclick = () => {
    openLightbox(config.aiPhotoUrl, config.aiCaption);
  };
}

function renderQuiz() {
  const body = document.getElementById("quizBody");
  const stepText = document.getElementById("quizStepText");
  const scoreText = document.getElementById("quizScoreText");
  scoreText.textContent = `Acertos: ${quizScore}`;

  if (quizIndex >= QUIZ_DATA.length) {
    stepText.textContent = "Concluído";
    quizFinished = true;
    document.getElementById("secretMemorySection").classList.remove("hidden");
    body.innerHTML = `
      <p class="quiz-question">Você acertou ${quizScore} de ${QUIZ_DATA.length} perguntas!</p>
      <p class="feedback-msg">"Independentemente da pontuação, você já sabe que tem um lugar especial na minha história. ❤️"</p>
      <button type="button" id="restartQuizBtn" class="btn-secondary" style="margin-top:14px;">Refazer Quiz</button>
    `;
    document.getElementById("restartQuizBtn").onclick = () => {
      quizIndex = 0;
      quizScore = 0;
      quizAnswered = false;
      renderQuiz();
    };
    return;
  }

  const item = QUIZ_DATA[quizIndex];
  stepText.textContent = `Pergunta ${quizIndex + 1} de ${QUIZ_DATA.length}`;
  quizAnswered = false;

  body.innerHTML = `
    <p class="quiz-question">${escapeHtml(item.q)}</p>
    <div class="quiz-options">
      ${item.options.map((opt, i) => `<button type="button" class="quiz-option" data-idx="${i}">${escapeHtml(opt)}</button>`).join("")}
    </div>
    <div id="quizFeedback" class="quiz-feedback hidden"></div>
  `;

  body.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const chosen = Number(btn.dataset.idx);
      const isRight = chosen === item.correct;
      if (isRight) quizScore += 1;

      const fb = document.getElementById("quizFeedback");
      fb.classList.remove("hidden");
      fb.innerHTML = `
        <p>${escapeHtml(isRight ? item.ok : item.no)}</p>
        <button type="button" id="nextQuizBtn" class="btn-primary" style="margin-top:12px;">
          ${quizIndex + 1 < QUIZ_DATA.length ? "Próxima pergunta" : "Ver resultado e surpresa"}
        </button>
      `;
      document.getElementById("nextQuizBtn").onclick = () => {
        quizIndex += 1;
        renderQuiz();
      };
    });
  });
}

function renderPlaylist() {
  const grid = document.getElementById("playlistGrid");
  grid.innerHTML = PLAYLIST.map((t) => `
    <article class="track-card">
      <img class="track-cover" src="${t.cover}" alt="${escapeHtml(t.title)}" />
      <div>
        <h3 class="track-title">${escapeHtml(t.title)}</h3>
        <p class="muted-text">${escapeHtml(t.artist)}</p>
      </div>
      <a class="btn-secondary track-link" href="${t.url}" target="_blank" rel="noopener noreferrer">Ouvir 🎵</a>
    </article>
  `).join("");
}

function renderWishes() {
  const grid = document.getElementById("wishesGrid");
  grid.innerHTML = WISHES.map((w) => `
    <div class="wish-card">
      <span class="wish-star">✦</span>
      <p>${escapeHtml(w)}</p>
    </div>
  `).join("");
}

function renderFinalMessage() {
  const box = document.getElementById("finalMessageBox");
  box.innerHTML = "";
  FINAL_PARAGRAPHS.forEach((line, i) => {
    setTimeout(() => {
      const p = document.createElement("p");
      p.textContent = line;
      box.appendChild(p);
    }, i * 750);
  });
}

/* Mensagens (Local + Firebase REST + Supabase) */
async function fetchMessages() {
  const { provider, supabaseUrl, supabaseKey, firebaseDbUrl } = config.cloud;
  if (provider === "supabase" && supabaseUrl && supabaseKey) {
    const res = await fetch(`${supabaseUrl}/rest/v1/messages?select=*&order=created_at.asc`, {
      headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` }
    });
    if (!res.ok) throw new Error("Falha ao buscar no Supabase");
    return res.json();
  }
  if (provider === "firebase" && firebaseDbUrl) {
    const res = await fetch(`${firebaseDbUrl.replace(/\/$/, "")}/messages.json`);
    if (!res.ok) throw new Error("Falha ao buscar no Firebase");
    const data = await res.json();
    if (!data) return [];
    return Object.entries(data).map(([id, v]) => ({ id, ...v }));
  }
  return JSON.parse(localStorage.getItem(MESSAGES_KEY) || "[]");
}

async function persistMessage(msg) {
  const { provider, supabaseUrl, supabaseKey, firebaseDbUrl } = config.cloud;
  if (provider === "supabase" && supabaseUrl && supabaseKey) {
    const res = await fetch(`${supabaseUrl}/rest/v1/messages`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify(msg)
    });
    if (!res.ok) throw new Error("Falha ao salvar no Supabase");
    return;
  }
  if (provider === "firebase" && firebaseDbUrl) {
    const res = await fetch(`${firebaseDbUrl.replace(/\/$/, "")}/messages.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msg)
    });
    if (!res.ok) throw new Error("Falha ao salvar no Firebase");
    return;
  }
  const current = JSON.parse(localStorage.getItem(MESSAGES_KEY) || "[]");
  current.push(msg);
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(current));
}

async function renderConversation() {
  const thread = document.getElementById("conversationThread");
  const badge = document.getElementById("unreadCountBadge");
  try {
    const msgs = await fetchMessages();
    const unread = msgs.filter((m) => m.sender === "caio" && !m.read_by_lili).length;
    badge.textContent = `${unread} ${unread === 1 ? "nova" : "novas"}`;
    thread.innerHTML = msgs.length
      ? msgs.map((m) => `
          <div class="bubble ${m.sender === "lili" ? "lili" : "caio"}">
            <div class="bubble-meta">${escapeHtml(m.author || (m.sender === "lili" ? "Lili" : "Caio"))} • ${escapeHtml(m.created_at || "")}</div>
            <div>${escapeHtml(m.text)}</div>
          </div>
        `).join("")
      : `<p class="muted-text">Nenhuma mensagem ainda.</p>`;
  } catch (err) {
    thread.innerHTML = `<p class="error-msg">${escapeHtml(err.message)}</p>`;
  }
}

function updateBackendBadge() {
  const badge = document.getElementById("backendStatusBadge");
  const p = config.cloud.provider;
  badge.textContent = p === "supabase" ? "Supabase Conectado" : p === "firebase" ? "Firebase Conectado" : "Modo Local (Preview)";
}

/* Helpers */
function readFileAsDataUrl(file, cb) {
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

function openLightbox(src, caption) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  document.getElementById("lightbox").classList.remove("hidden");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* Eventos */
function bindEvents() {
  document.getElementById("openGiftBtn").addEventListener("click", openGift);
  document.getElementById("giftTrigger").addEventListener("click", openGift);

  document.getElementById("toggleLetterBtn").addEventListener("click", () => {
    document.getElementById("letterPaper").classList.toggle("open");
  });

  document.getElementById("addPhotoInput").addEventListener("change", (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      readFileAsDataUrl(file, (src) => {
        config.photos.push({
          id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          category: "Nova lembrança",
          featured: false,
          caption: file.name.replace(/\.[^.]+$/, ""),
          src
        });
        saveConfig();
        renderAlbum();
      });
    });
  });

  document.getElementById("resetPhotosBtn").addEventListener("click", () => {
    config.photos = structuredClone(DEFAULT_CONFIG.photos);
    saveConfig();
    renderAlbum();
  });

  document.getElementById("replaceAiPhotoInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (src) => {
      config.aiPhotoUrl = src;
      saveConfig();
      renderAiSection();
    });
  });

  document.getElementById("copyAiPromptBtn").addEventListener("click", () => {
    const prompt = "Fotografia realista e aconchegante de Natal com Lili e Caio lado a lado, pose natural e espontânea, preservando rostos e traços reais, luzes douradas, árvore de Natal ao fundo, iluminação suave, acabamento fotográfico.";
    navigator.clipboard?.writeText(prompt);
    alert("Prompt copiado!");
  });

  document.querySelectorAll(".ornament").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = ORNAMENTS[Number(btn.dataset.ornament)];
      document.getElementById("ornamentTag").textContent = item.tag;
      document.getElementById("ornamentText").textContent = item.text;
    });
  });

  document.getElementById("smileBtn").addEventListener("click", () => {
    let next = Math.floor(Math.random() * SMILE_QUOTES.length);
    if (next === lastSmileIdx) next = (next + 1) % SMILE_QUOTES.length;
    lastSmileIdx = next;
    document.getElementById("smileQuote").textContent = `"${SMILE_QUOTES[next]}"`;
  });

  document.getElementById("specialGiftBtn").addEventListener("click", () => {
    document.getElementById("specialGiftMessage").classList.toggle("hidden");
  });

  document.getElementById("saveSecretBtn").addEventListener("click", () => {
    document.getElementById("secretSavedMsg").classList.remove("hidden");
  });

  document.getElementById("replayFinalBtn").addEventListener("click", renderFinalMessage);

  document.getElementById("closeLightboxBtn").addEventListener("click", () => {
    document.getElementById("lightbox").classList.add("hidden");
  });

  /* Mensagens Caio -> Lili */
  document.getElementById("caioMessageForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const author = document.getElementById("caioNameInput").value.trim() || "Caio";
    const text = document.getElementById("caioTextInput").value.trim();
    const status = document.getElementById("caioSendStatus");
    const env = document.getElementById("envelopeAnim");
    if (!text) return;

    try {
      await persistMessage({
        sender: "caio",
        author,
        text,
        read_by_lili: false,
        created_at: new Date().toLocaleString("pt-BR")
      });
      env.classList.add("sent");
      setTimeout(() => env.classList.remove("sent"), 700);
      status.textContent = "Sua mensagem foi enviada! Agora ela está guardada com carinho.";
      status.classList.remove("hidden");
      document.getElementById("caioTextInput").value = "";
      if (liliUnlocked) renderConversation();
    } catch (err) {
      status.textContent = `Erro ao enviar: ${err.message}`;
      status.classList.remove("hidden");
    }
  });

  /* Área Privada da Lili */
  document.getElementById("liliUnlockBtn").addEventListener("click", () => {
    const pass = document.getElementById("liliPassInput").value;
    const errEl = document.getElementById("liliAuthError");
    if (pass === config.liliPass) {
      liliUnlocked = true;
      errEl.classList.add("hidden");
      document.getElementById("liliAuthBox").classList.add("hidden");
      document.getElementById("liliInboxPanel").classList.remove("hidden");
      renderConversation();
    } else {
      errEl.textContent = "Senha incorreta.";
      errEl.classList.remove("hidden");
    }
  });

  document.getElementById("liliLockBtn").addEventListener("click", () => {
    liliUnlocked = false;
    document.getElementById("liliPassInput").value = "";
    document.getElementById("liliInboxPanel").classList.add("hidden");
    document.getElementById("liliAuthBox").classList.remove("hidden");
  });

  document.getElementById("liliReplyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("liliReplyInput");
    const text = input.value.trim();
    if (!text) return;
    await persistMessage({
      sender: "lili",
      author: "Lili",
      text,
      read_by_lili: true,
      created_at: new Date().toLocaleString("pt-BR")
    });
    input.value = "";
    renderConversation();
  });

  /* Painel de Edição */
  const drawer = document.getElementById("editorDrawer");
  document.getElementById("toggleEditorBtn").addEventListener("click", () => {
    document.getElementById("editWelcomeTitle").value = config.welcomeTitle;
    document.getElementById("editLetterText").value = config.letterParagraphs.join("

");
    document.getElementById("editAiCaption").value = config.aiCaption;
    document.getElementById("editLiliPass").value = config.liliPass;
    document.getElementById("cloudProviderSelect").value = config.cloud.provider;
    document.getElementById("supabaseUrlInput").value = config.cloud.supabaseUrl;
    document.getElementById("supabaseKeyInput").value = config.cloud.supabaseKey;
    document.getElementById("firebaseDbUrlInput").value = config.cloud.firebaseDbUrl;
    drawer.classList.remove("hidden");
  });

  document.getElementById("closeEditorBtn").addEventListener("click", () => drawer.classList.add("hidden"));

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const isCloud = btn.dataset.tab === "cloud";
      document.getElementById("tabTexts").classList.toggle("hidden", isCloud);
      document.getElementById("tabCloud").classList.toggle("hidden", !isCloud);
    });
  });

  document.getElementById("saveCustomizationsBtn").addEventListener("click", () => {
    config.welcomeTitle = document.getElementById("editWelcomeTitle").value.trim() || DEFAULT_CONFIG.welcomeTitle;
    const rawLetter = document.getElementById("editLetterText").value.trim();
    if (rawLetter) {
      config.letterParagraphs = rawLetter.split(/
\s*
/).map((s) => s.trim()).filter(Boolean);
    }
    config.aiCaption = document.getElementById("editAiCaption").value.trim() || DEFAULT_CONFIG.aiCaption;
    config.liliPass = document.getElementById("editLiliPass").value.trim() || DEFAULT_CONFIG.liliPass;
    saveConfig();
    document.querySelector(".welcome-title").textContent = config.welcomeTitle;
    renderLetter();
    renderAiSection();
    alert("Alterações salvas!");
  });

  document.getElementById("exportConfigBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "presente-caio-config.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("saveCloudBtn").addEventListener("click", () => {
    config.cloud = {
      provider: document.getElementById("cloudProviderSelect").value,
      supabaseUrl: document.getElementById("supabaseUrlInput").value.trim(),
      supabaseKey: document.getElementById("supabaseKeyInput").value.trim(),
      firebaseDbUrl: document.getElementById("firebaseDbUrlInput").value.trim()
    };
    saveConfig();
    updateBackendBadge();
    alert("Configuração de banco salva!");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".welcome-title").textContent = config.welcomeTitle;
  initFairyLights();
  initSnow();
  renderLetter();
  renderAlbum();
  renderAiSection();
  renderQuiz();
  renderPlaylist();
  renderWishes();
  updateBackendBadge();
  bindEvents();
});