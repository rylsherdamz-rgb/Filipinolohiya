/* =========================================================
   Filipinolohiya — words + Wrapped story + Spotify player
   ========================================================= */

const WORDS = [
  { word: "kilig", say: "KEE-lig · pangngalan", gloss: "the giddy rush when love happens",
    more: "That fluttery, can't-stop-smiling feeling — butterflies, but louder. You feel it from a text, a glance, or a love story that isn't even yours.",
    ex: "Kinikilig ako tuwing nagre-reply siya." },
  { word: "gigil", say: "gee-GIL · pangngalan", gloss: "the urge to squeeze something unbearably cute",
    more: "When a baby's cheeks or a puppy is so cute you grit your teeth and want to pinch it. Affection with nowhere to go.",
    ex: "Nakakagigil ang pisngi ng pamangkin ko!" },
  { word: "tampo", say: "tam-PO · pangngalan", gloss: "a quiet sulk, waiting to be coaxed back",
    more: "Withdrawing a little when someone you love hurts you — not anger, just a soft distance that hopes they'll notice and come make it right (suyo).",
    ex: "Nagtatampo siya kasi nakalimutan ko ang kaarawan niya." },
  { word: "pagtingin", say: "pag-TI-ngin · pangngalan", gloss: "regard, affection — literally, “the way you look at someone”",
    more: "From tingin, to look. To have pagtingin for someone is to see them a certain way. A YouTube comment on Ben&Ben's song “Pagtingin” became the story behind “Lifetime.”",
    ex: "Matagal na akong may pagtingin sa iyo." },
  { word: "sana", say: "SA-na · pang-abay", gloss: "I hope · if only · it should have been",
    more: "A single word that holds both a wish for the future and a regret about the past. The whole of “what if,” in two syllables.",
    ex: "Sana sinabi ko na noon pa." },
  { word: "alimuom", say: "a-li-MU-om · pangngalan", gloss: "the warm scent that rises when rain hits hot ground",
    more: "The steam and smell of earth after the first rain on a scorching day. Close to “petrichor,” but with the heat still in it.",
    ex: "Naamoy ko ang alimuom pagbuhos ng ulan." },
  { word: "hiraya", say: "hi-RA-ya · pangngalan", gloss: "the fruit of hopes, dreams and imagination",
    more: "An old Tagalog word, best known from the blessing “hiraya manawari” — may the wishes of your heart be granted.",
    ex: "Hiraya manawari, kaibigan." },
  { word: "lambing", say: "lam-BING · pangngalan", gloss: "tender, clingy, sweet affection",
    more: "The small soft ways people show love — leaning on a shoulder, a playful whine, a nickname. Being malambing is a love language.",
    ex: "Naglalambing na naman ang bunso." },
  { word: "bayanihan", say: "ba-ya-NI-han · pangngalan", gloss: "a whole community carrying the load together",
    more: "Named for neighbors literally lifting a house onto their shoulders to move it. Helping without being asked, because that's what we do.",
    ex: "Bayanihan ang nagbangon sa barangay pagkatapos ng bagyo." },
  { word: "bahala na", say: "ba-HA-la na · parirala", gloss: "come what may — leap, and trust what follows",
    more: "Often traced to Bathala, the old supreme god. Not giving up, but stepping forward with courage when you can't control the outcome.",
    ex: "Bahala na, aaminin ko na sa kanya." },
  { word: "tadhana", say: "tad-HA-na · pangngalan", gloss: "fate, destiny — what was written for you",
    more: "The force that decides who you meet and when. Sometimes kind, sometimes just a little late.",
    ex: "Baka hindi tayo para sa isa't isa sa tadhanang ito." },
  { word: "takipsilim", say: "ta-kip-SI-lim · pangngalan", gloss: "dusk — the moment light starts to close",
    more: "From takip (cover) and silim (dimness): the sky pulling a blanket over the day. Blue going gold going dark.",
    ex: "Nagkita kami tuwing takipsilim sa may dalampasigan." },
  { word: "habambuhay", say: "ha-bam-BU-hay · pang-abay", gloss: "for a lifetime — for as long as life lasts",
    more: "From haba (length) and buhay (life). The longest promise in the language, and the one at the heart of every “what if.”",
    ex: "Ikaw ang pipiliin ko, habambuhay." },
];

const THEMES = ["t-blue", "t-sun", "t-royal", "t-sky", "t-ink"];

/* ---------------- marquee ---------------- */
const marquee = document.getElementById("marquee");
const mWords = [...WORDS, ...WORDS].map(w => `<span>${w.word}</span>`).join("");
marquee.innerHTML = mWords + mWords;

/* ---------------- glossary ---------------- */
const grid = document.getElementById("grid");
function renderGrid(filter = "") {
  const q = filter.trim().toLowerCase();
  const list = WORDS.filter(w =>
    !q || w.word.includes(q) || w.gloss.toLowerCase().includes(q) || w.more.toLowerCase().includes(q));
  if (!list.length) { grid.innerHTML = `<p class="empty">Wala pang ganyang salita dito. <em>Sana</em> meron.</p>`; return; }
  grid.innerHTML = list.map(w => {
    const i = WORDS.indexOf(w);
    return `
    <button class="card ${THEMES[i % THEMES.length]}" aria-expanded="false">
      <span class="card__blob" aria-hidden="true"></span>
      <span class="card__num">#${String(i + 1).padStart(2, "0")}</span>
      <span>
        <span class="card__word" style="display:block">${w.word}</span>
        <span class="card__gloss" style="display:block">${w.gloss}</span>
        <span class="card__more" style="display:block">
          <span style="display:block;opacity:.7;font-size:.85rem;margin-bottom:.4rem">${w.say}</span>
          ${w.more}
          <span class="ex" style="display:block">${w.ex}</span>
        </span>
      </span>
    </button>`;
  }).join("");
}
renderGrid();
grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  card.classList.toggle("open");
  card.setAttribute("aria-expanded", card.classList.contains("open"));
});
document.getElementById("search").addEventListener("input", e => renderGrid(e.target.value));

/* =========================================================
   WRAPPED STORY
   ========================================================= */
const W = Object.fromEntries(WORDS.map(w => [w.word, w]));

function wordSlide(w, bg, deco) {
  return { bg, duration: 7500, html: `
    ${deco}
    <p class="kicker">Salita ng taon · #${WORDS.indexOf(w) + 1}</p>
    <h2 class="big">${w.word}</h2>
    <p class="say">${w.say}</p>
    <p class="meaning">${w.gloss}</p>
    <p class="note">${w.more}</p>` };
}

const SLIDES = [
  { bg: "bg-blue", duration: 5000, html: `
      <span class="deco circle float" style="width:46vmin;height:46vmin;background:var(--sun);right:-10vmin;top:-8vmin"></span>
      <span class="deco circle" style="width:30vmin;height:30vmin;border:5vmin solid var(--royal);left:-8vmin;bottom:-6vmin"></span>
      <p class="kicker" style="color:var(--sun)">Filipinolohiya Wrapped 2026</p>
      <h2 class="headline">Hindi lahat ng <em>damdamin</em> may salita sa Ingles.</h2>
      <p class="sub">Not every feeling has an English word. These are the ones that held your year.</p>` },

  { bg: "bg-sun", duration: 5500, html: `
      <span class="deco burst spin" style="width:40vmin;height:40vmin;background:var(--royal);right:6vw;bottom:8vh"></span>
      <p class="kicker">Ngayong taon, nakaramdam ka ng</p>
      <p class="stat" data-count="1024">0</p>
      <h2 class="headline" style="font-size:clamp(2rem,5vw,4rem)">na beses ng <em>kilig.</em></h2>
      <p class="sub">Probably more. Hindi lang namin nabilang lahat.</p>` },

  wordSlide(W["kilig"], "bg-royal", `
      <span class="deco circle float" style="width:24vmin;height:24vmin;background:var(--sun);right:10vw;top:14vh"></span>
      <span class="deco circle float" style="width:12vmin;height:12vmin;background:var(--sky);right:30vw;top:8vh;animation-delay:-3s"></span>`),

  wordSlide(W["gigil"], "bg-sun", `
      <span class="deco burst spin" style="width:34vmin;height:34vmin;background:var(--blue);right:-4vmin;top:6vh"></span>`),

  wordSlide(W["tampo"], "bg-sky", `
      <span class="deco circle" style="width:60vmin;height:60vmin;background:var(--cream);right:-20vmin;bottom:-24vmin"></span>`),

  wordSlide(W["pagtingin"], "bg-ink", `
      <span class="deco circle float" style="width:36vmin;height:36vmin;border:3vmin solid var(--sun);right:6vw;top:12vh"></span>
      <span class="deco circle float" style="width:10vmin;height:10vmin;background:var(--sun);right:calc(6vw + 13vmin);top:calc(12vh + 13vmin)"></span>`),

  { bg: "bg-cream", duration: 7000, html: `
      <span class="deco wave" style="bottom:0;background:var(--blue)"></span>
      <p class="kicker">Ang top 5 mo</p>
      <ol class="toplist">
        <li style="animation-delay:.15s"><span>01</span>kilig</li>
        <li style="animation-delay:.3s"><span>02</span>sana</li>
        <li style="animation-delay:.45s"><span>03</span>pagtingin</li>
        <li style="animation-delay:.6s"><span>04</span>tampo</li>
        <li style="animation-delay:.75s"><span>05</span>bahala na</li>
      </ol>` },

  wordSlide(W["sana"], "bg-blue", `
      <span class="deco circle float" style="width:50vmin;height:50vmin;background:var(--royal);right:-14vmin;top:-10vmin"></span>`),

  { ...wordSlide(W["alimuom"], "bg-royal", `
      <span class="deco rain" style="inset:0;color:var(--sky)">${Array.from({ length: 22 }, (_, i) =>
        `<i style="left:${(i * 4.7) % 100}%;animation-delay:-${(i * .37) % 1.1}s;animation-duration:${.9 + (i % 4) * .15}s"></i>`).join("")}</span>`) },

  wordSlide(W["bahala na"], "bg-sun", `
      <span class="deco" style="width:70vmin;height:14vmin;border-radius:999px;background:var(--blue);right:-20vmin;top:16vh;transform:rotate(-18deg)"></span>`),

  wordSlide(W["takipsilim"], "bg-ink", `
      <span class="deco circle" style="width:70vmin;height:70vmin;background:linear-gradient(var(--sun),var(--amber));left:50%;bottom:-48vmin;transform:translateX(-50%)"></span>`),

  { bg: "bg-blue", duration: 5500, html: `
      <span class="deco circle float" style="width:80vmin;height:80vmin;border:2px solid var(--sun);left:50%;top:50%;margin:-40vmin 0 0 -40vmin;opacity:.4"></span>
      <p class="kicker" style="color:var(--sun)">At ang salita mo ng taon ay…</p>
      <h2 class="headline">Isang salitang kasinghaba ng <em>buhay.</em></h2>` },

  wordSlide(W["habambuhay"], "bg-sun", `
      <span class="deco circle float" style="width:46vmin;height:46vmin;background:var(--royal);right:-8vmin;bottom:-8vmin"></span>
      <span class="deco burst spin" style="width:14vmin;height:14vmin;background:var(--blue);right:30vw;top:12vh"></span>`),

  { bg: "bg-royal", duration: 0, end: true, html: `
      <span class="deco circle" style="width:40vmin;height:40vmin;background:var(--sun);left:-12vmin;top:-12vmin;opacity:.9"></span>
      <span class="deco burst spin" style="width:20vmin;height:20vmin;background:var(--sky);right:6vw;bottom:10vh"></span>
      <div class="summary">
        <h3>Filipinolohiya Wrapped 2026</h3>
        <p class="big">habambuhay</p>
        <div class="cols">
          <div><h4>Top words</h4><p>1 kilig<br>2 sana<br>3 pagtingin<br>4 tampo<br>5 bahala na</p></div>
          <div><h4>Soundtrack</h4><p>Lifetime<br><span style="font-weight:600;opacity:.75">Ben&amp;Ben</span></p>
               <h4 style="margin-top:.9rem">Kilig count</h4><p>1,024</p></div>
        </div>
        <p class="brand"><span>filipinolohiya</span><span>✦</span></p>
      </div>
      <div class="end-actions">
        <button class="btn btn--sun" data-act="replay">↺ Ulitin</button>
        <button class="btn btn--ghost" data-act="explore">Tingnan lahat ng salita</button>
      </div>` },
];

const story = document.getElementById("story");
const stage = document.getElementById("stage");
const bars = document.getElementById("bars");
const pauseBtn = document.getElementById("pauseStory");
let idx = 0, elapsed = 0, last = 0, raf = null, paused = false, holding = false;

bars.innerHTML = SLIDES.map(() => `<div class="bar"><i></i></div>`).join("");
const barEls = [...bars.children];

function show(i) {
  idx = Math.max(0, Math.min(SLIDES.length - 1, i));
  const s = SLIDES[idx];
  stage.innerHTML = `<div class="slide ${s.bg}">${s.html}</div>`;
  barEls.forEach((b, j) => {
    b.classList.toggle("done", j < idx);
    b.firstElementChild.style.width = j < idx ? "100%" : "0";
  });
  elapsed = 0;
  const counter = stage.querySelector("[data-count]");
  if (counter) countUp(counter, +counter.dataset.count);
  story.classList.toggle("at-end", !!s.end);
  if (s.end) barEls[idx].firstElementChild.style.width = "100%";
}

function countUp(el, target) {
  const t0 = performance.now(), dur = 1800;
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(target * e).toLocaleString("en-US");
    if (p < 1 && story.classList.contains("is-open")) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function tick(t) {
  const dt = last ? t - last : 0; last = t;
  const s = SLIDES[idx];
  if (!paused && !holding && s.duration) {
    elapsed += dt;
    barEls[idx].firstElementChild.style.width = Math.min(100, (elapsed / s.duration) * 100) + "%";
    if (elapsed >= s.duration) show(idx + 1);
  }
  raf = requestAnimationFrame(tick);
}

function openStory() {
  story.classList.add("is-open");
  story.setAttribute("aria-hidden", "false");
  document.body.classList.add("story-open");
  paused = false; pauseBtn.textContent = "❚❚";
  show(0);
  last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  playMusic();
}
function closeStory() {
  story.classList.remove("is-open");
  story.setAttribute("aria-hidden", "true");
  document.body.classList.remove("story-open");
  cancelAnimationFrame(raf);
}

document.getElementById("startStory").addEventListener("click", openStory);
document.getElementById("closeStory").addEventListener("click", closeStory);
document.getElementById("next").addEventListener("click", () => show(idx + 1));
document.getElementById("prev").addEventListener("click", () => show(idx - 1));
pauseBtn.addEventListener("click", () => {
  paused = !paused; pauseBtn.textContent = paused ? "▶" : "❚❚";
});
stage.addEventListener("click", e => {
  const act = e.target.closest("[data-act]")?.dataset.act;
  if (act === "replay") show(0);
  if (act === "explore") { closeStory(); document.getElementById("salita").scrollIntoView(); }
});
document.addEventListener("keydown", e => {
  if (!story.classList.contains("is-open")) return;
  if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); show(idx + 1); }
  if (e.key === "ArrowLeft") show(idx - 1);
  if (e.key === "Escape") closeStory();
});

/* =========================================================
   SPOTIFY — Lifetime (Reimagined), Ben&Ben
   ========================================================= */
const TRACK = "spotify:track:2c5JKO8gPaOFVxQ0elwXEG";
const player = document.getElementById("player");
let controller = null, wantPlay = false, started = false;

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  IFrameAPI.createController(
    document.getElementById("embed"),
    { uri: TRACK, width: "100%", height: 80, theme: "dark" },
    (c) => {
      controller = c;
      c.addListener("playback_update", e => {
        player.classList.toggle("playing", !e.data.isPaused);
      });
      if (wantPlay) { c.play(); started = true; }
    }
  );
};

function playMusic() {
  wantPlay = true;
  player.classList.remove("min");
  if (!controller) return;
  if (started) controller.resume(); else { controller.play(); started = true; }
}

document.getElementById("playerToggle").addEventListener("click", () => {
  player.classList.toggle("min");
  document.getElementById("playerToggle").textContent = player.classList.contains("min") ? "+" : "–";
});
