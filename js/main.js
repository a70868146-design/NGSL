/* ============================================================
 * NGSL 高频词 · 15 篇主题短文（全量覆盖）
 *  - 首页篇目目录
 *  - 短文区 + 补充练习句区
 *  - 点击单词朗读 / 句尾朗读整句
 *  - 音标默认隐藏，可切换
 * ============================================================ */

const speechOK = ("speechSynthesis" in window);
let showTranslit = !speechOK;

function speakText(text) {
  if (!speechOK) { alert("当前浏览器不支持语音朗读"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

function toggleTranslit() {
  showTranslit = !showTranslit;
  document.querySelectorAll(".tr").forEach(el => el.classList.toggle("hide", !showTranslit));
  document.querySelectorAll("#transToggle").forEach(b => b.textContent = "音标：" + (showTranslit ? "开" : "关"));
}

function initToggle() {
  document.querySelectorAll("#transToggle").forEach(b => {
    b.textContent = "音标：" + (showTranslit ? "开" : "关");
    b.onclick = toggleTranslit;
  });
}

/* 单个词块：英文 / 中文 / 音标 */
function makeCell(token) {
  const info = ngslData.dict[token] || ["", ""];
  const cn = info[0] || "";
  const cell = document.createElement("div");
  cell.className = "cell" + (cn ? "" : " aux");

  const en = document.createElement("div");
  en.className = "en";
  en.textContent = token;
  en.onclick = () => {
    document.querySelectorAll(".en.say").forEach(e => e.classList.remove("say"));
    en.classList.add("say");
    speakText(token.replace(/[^A-Za-z'-]/g, ""));
  };

  const c = document.createElement("div");
  c.className = "cn";
  c.textContent = cn;

  const t = document.createElement("div");
  t.className = "tr" + (showTranslit ? "" : " hide");
  t.textContent = info[1] || "";

  cell.appendChild(en);
  cell.appendChild(c);
  cell.appendChild(t);
  return cell;
}

function renderSentence(sent) {
  const item = document.createElement("div");
  item.className = "sentence-item";
  const row = document.createElement("div");
  row.className = "word-row";

  const tokens = sent.t.split(/\s+/).filter(Boolean);
  tokens.forEach(tk => row.appendChild(makeCell(tk)));

  const all = document.createElement("div");
  all.className = "speak-all";
  all.innerHTML = '<button class="btn-sentence">🔊</button>';
  all.onclick = () => speakText(sent.t);
  row.appendChild(all);

  item.appendChild(row);
  return item;
}

/* ---------- 首页 ---------- */
function renderIndex() {
  const box = document.getElementById("passageList");
  if (!box) return;
  box.innerHTML = "";

  ngslData.passages.forEach(p => {
    const main = p.story.filter(s => !s.x).length;
    const extra = p.story.length - main;
    const card = document.createElement("div");
    card.className = "passage-card";
    card.innerHTML =
      '<div class="card-title">' + p.title + "</div>" +
      '<div class="card-meta"><span>短文 ' + main + ' 句</span>' +
      '<span>补充 ' + extra + ' 句</span></div>';
    card.onclick = () => { window.location.href = "passage.html?id=" + p.id; };
    box.appendChild(card);
  });
}

/* ---------- 阅读页 ---------- */
function renderPassage() {
  const pid = Number(new URLSearchParams(location.search).get("id"));
  const p = ngslData.passages.find(x => x.id === pid);
  const titleEl = document.getElementById("passageTitle");
  const wrap = document.getElementById("sentenceWrap");
  if (!p) { titleEl.textContent = "未找到该篇"; return; }
  titleEl.textContent = p.title;
  wrap.innerHTML = "";

  const main = p.story.filter(s => !s.x);
  const extra = p.story.filter(s => s.x);

  const t1 = document.createElement("div");
  t1.className = "section-title";
  t1.textContent = "📖 主题短文（" + main.length + " 句）";
  wrap.appendChild(t1);

  const w1 = document.createElement("div");
  w1.className = "story-wrap";
  main.forEach(s => w1.appendChild(renderSentence(s)));
  wrap.appendChild(w1);

  if (extra.length) {
    const btn = document.createElement("button");
    btn.className = "btn-toggle extra-toggle";
    btn.textContent = "展开补充句（" + extra.length + " 句）";
    wrap.appendChild(btn);

    const box = document.createElement("div");
    box.style.display = "none";

    const t2 = document.createElement("div");
    t2.className = "section-title";
    t2.textContent = "✏️ 补充句（" + extra.length + " 句）";
    box.appendChild(t2);

    const w2 = document.createElement("div");
    w2.className = "story-wrap";
    extra.forEach(s => w2.appendChild(renderSentence(s)));
    box.appendChild(w2);
    wrap.appendChild(box);

    btn.onclick = () => {
      const open = box.style.display !== "none";
      box.style.display = open ? "none" : "block";
      btn.textContent = (open ? "展开补充句（" : "收起补充句（") + extra.length + " 句）";
    };
  }

  const back = document.getElementById("backBtn");
  if (back) back.onclick = () => (window.location.href = "index.html");
}

window.addEventListener("DOMContentLoaded", () => {
  initToggle();
  if (window.location.pathname.includes("passage.html")) renderPassage();
  else renderIndex();
});
