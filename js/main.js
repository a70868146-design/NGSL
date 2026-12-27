/* ============================================================
 * NGSL 2809 短文背诵 · 交互逻辑
 *  - 首页篇章目录
 *  - 点击单词朗读 / 整句连读
 *  - 音译开关（支持语音时默认隐藏）
 * ============================================================ */

// 语音能力检测：支持语音则音译默认隐藏，不支持则默认显示
const speechOK = ("speechSynthesis" in window);
let showTranslit = !speechOK;

/* ---------- 语音朗读 ---------- */
function speakText(text) {
  if (!speechOK) { alert("当前浏览器不支持语音朗读"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

/* ---------- 音译开关 ---------- */
function toggleTranslit() {
  showTranslit = !showTranslit;
  document.querySelectorAll(".tr").forEach(el => el.classList.toggle("hide", !showTranslit));
  document.querySelectorAll("#transToggle").forEach(b => b.textContent = "音译：" + (showTranslit ? "开" : "关"));
}

function initToggleButton() {
  document.querySelectorAll("#transToggle").forEach(b => {
    b.textContent = "音译：" + (showTranslit ? "开" : "关");
    b.onclick = toggleTranslit;
  });
}

/* ---------- 首页目录 ---------- */
function renderIndex() {
  const box = document.getElementById("passageList");
  if (!box) return;
  box.innerHTML = "";

  passageData.forEach(p => {
    let nw = 0, od = 0;
    p.sentences.forEach(s => s.words.forEach(w => (w.type === "new" ? nw++ : od++)));

    const card = document.createElement("div");
    card.className = "passage-card";
    card.innerHTML =
      '<div class="card-title">' + p.title + "</div>" +
      '<div class="card-meta">' +
        "<span>" + p.sentences.length + " 句</span>" +
        '<span class="tag">新词 ' + nw + "</span>" +
        '<span class="tag old">复习词 ' + od + "</span>" +
      "</div>";
    card.onclick = () => { window.location.href = "passage.html?id=" + p.id; };
    box.appendChild(card);
  });
}

/* ---------- 阅读页 ---------- */
function renderPassage() {
  const params = new URLSearchParams(location.search);
  const pid = Number(params.get("id"));
  const passage = passageData.find(x => x.id === pid);
  if (!passage) { document.getElementById("passageTitle").textContent = "未找到该篇"; return; }

  document.getElementById("passageTitle").textContent = passage.title;
  const wrap = document.getElementById("sentenceWrap");
  wrap.innerHTML = "";

  passage.sentences.forEach(sent => {
    const item = document.createElement("div");
    item.className = "sentence-item";
    const row = document.createElement("div");
    row.className = "word-row";

    sent.words.forEach(w => {
      const cell = document.createElement("div");
      cell.className = "cell";

      const en = document.createElement("div");
      en.className = "en";
      en.textContent = w.en;
      en.onclick = () => {
        document.querySelectorAll(".en.say").forEach(e => e.classList.remove("say"));
        en.classList.add("say");
        speakText(w.en);
      };

      const cn = document.createElement("div");
      cn.className = "cn";
      cn.textContent = w.cn;

      const tr = document.createElement("div");
      tr.className = "tr" + (showTranslit ? "" : " hide");
      tr.textContent = w.tr;

      cell.appendChild(en);
      cell.appendChild(cn);
      cell.appendChild(tr);
      row.appendChild(cell);
    });

    // 整句连读按钮
    const all = document.createElement("div");
    all.className = "speak-all";
    all.innerHTML = '<button class="btn-sentence">🔊 整句</button>';
    all.onclick = () => speakText(sent.words.map(w => w.en).join(" "));
    row.appendChild(all);

    item.appendChild(row);
    wrap.appendChild(item);
  });

  const back = document.getElementById("backBtn");
  if (back) back.onclick = () => (window.location.href = "index.html");
}

/* ---------- 入口 ---------- */
window.addEventListener("DOMContentLoaded", () => {
  initToggleButton();
  const path = window.location.pathname;
  if (path.includes("passage.html")) {
    renderPassage();
  } else {
    renderIndex();
  }
});
