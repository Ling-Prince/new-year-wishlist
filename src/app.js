(function () {
  "use strict";

  /* ============================================================
     CONFIG — 想改名字/称呼，只需要改这里。
     ============================================================ */

  var CONFIG = {
    year: 2027,
    toName: "宝宝",      // 她的名字或昵称；留空时用 "亲爱的你"
    fromName: "",        // 你的名字或署名，例如 "阿凌"；留空时用 "爱你的我"
    defaultSign: "你的女孩"
  };

  var QUESTIONS = [
    {
      id: "food",
      tag: "关于口味",
      label: "最喜欢的口味",
      titleLines: ["先说说吃吧——", "以下哪些是你的心头好？"],
      desc: "可以多选，贪心一点也没关系。",
      type: "multi",
      options: [
        { t: "火锅", e: "🍲" },
        { t: "烧烤", e: "🍢" },
        { t: "日料", e: "🍣" },
        { t: "甜品", e: "🍰" },
        { t: "奶茶", e: "🧋" },
        { t: "小龙虾", e: "🦞" },
        { t: "家常菜", e: "🍳" },
        { t: "西餐", e: "🥩" },
        { t: "螺蛳粉", e: "🍜" },
        { t: "炸鸡", e: "🍗" },
        { t: "水果", e: "🍓" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "还有什么好吃的？写在这里…",
      maxOther: 24
    },
    {
      id: "drink",
      tag: "关于那一杯",
      label: "最常点的那一杯",
      titleLines: ["你最近最常点的那一杯，", "是什么味道？"],
      desc: "可以多选，也可以只告诉我最常喝的那一种。",
      type: "multi",
      options: [
        { t: "奶茶", e: "🧋" },
        { t: "咖啡", e: "☕️" },
        { t: "果茶", e: "🍹" },
        { t: "气泡水", e: "🫧" },
        { t: "热可可", e: "🍫" },
        { t: "纯牛奶", e: "🥛" },
        { t: "可乐", e: "🥤" },
        { t: "白开水", e: "💧" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "具体一点：几分糖、什么小料？",
      maxOther: 30
    },
    {
      id: "flowers",
      tag: "关于浪漫",
      label: "最喜欢的花",
      titleLines: ["如果收到一束花，", "你最希望它是什么？"],
      desc: "选一个最心动的，也可以告诉我别的。",
      type: "single",
      options: [
        { t: "玫瑰", e: "🌹" },
        { t: "郁金香", e: "🌷" },
        { t: "向日葵", e: "🌻" },
        { t: "满天星", e: "✨" },
        { t: "小雏菊", e: "🌼" },
        { t: "绣球", e: "💠" },
        { t: "洋桔梗", e: "🌸" },
        { t: "百合", e: "🪷" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "是什么花？或者，是哪种惊喜？",
      maxOther: 24
    },
    {
      id: "gift",
      tag: "关于惊喜",
      label: "最想收到的礼物",
      titleLines: ["最近有没有什么，", "是收到会偷偷开心的？"],
      desc: "不许说『随便』哦，认真想一个。",
      type: "single",
      options: [
        { t: "一束花", e: "💐" },
        { t: "一封手写信", e: "✉️" },
        { t: "一个实用的惊喜", e: "🎁" },
        { t: "一起吃顿好的", e: "🍽️" },
        { t: "一次短途旅行", e: "🚞" },
        { t: "你亲手做的东西", e: "🪡" },
        { t: "一个小首饰", e: "💍" },
        { t: "一个惦记很久的小东西", e: "🛍️" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "具体是什么？悄悄告诉我…",
      maxOther: 30
    },
    {
      id: "style",
      tag: "关于审美",
      label: "偏爱的颜色 / 风格",
      titleLines: ["你最近偏爱的颜色，", "或是喜欢的风格是？"],
      desc: "多选几个也没关系，以后挑东西想更合你心意。",
      type: "multi",
      options: [
        { t: "奶油白", e: "🤍" },
        { t: "原木色", e: "🪵" },
        { t: "低饱和灰", e: "🌫️" },
        { t: "温柔粉", e: "🌸" },
        { t: "复古红", e: "🍒" },
        { t: "午夜蓝", e: "🌙" },
        { t: "黑粉甜酷", e: "🖤" },
        { t: "香槟金", e: "🥂" },
        { t: "马卡龙色系", e: "🍬" },
        { t: "花花绿绿都喜欢", e: "🌈" }
      ],
      extraText: {
        label: "还想补充一点…",
        placeholder: "比如：最近很喜欢某个牌子 / 某种风格",
        max: 30
      }
    },
    {
      id: "date",
      tag: "关于约会",
      label: "理想中的约会",
      titleLines: ["什么样的约会，", "会让你觉得『今天真好』？"],
      desc: "选一个最让你期待的。",
      type: "single",
      options: [
        { t: "提前安排好的惊喜", e: "🗓️" },
        { t: "说走就走的随性", e: "🎒" },
        { t: "安静地待在一起", e: "📖" },
        { t: "吃遍好吃的", e: "🍜" },
        { t: "一起做一件新鲜事", e: "🎨" },
        { t: "去吹吹风看看夜景", e: "🌃" },
        { t: "宅家看电影", e: "🍿" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "还有什么样的约会？",
      maxOther: 30
    },
    {
      id: "comfort",
      tag: "关于陪伴",
      label: "累的时候希望我怎么陪",
      titleLines: ["累的时候，", "你最希望我怎么陪你？"],
      desc: "我想提前记住，哪天你累了就用得上。",
      type: "single",
      options: [
        { t: "抱抱我，什么也别说", e: "🫂" },
        { t: "认真听我吐槽", e: "👂" },
        { t: "带我去吃好吃的", e: "🍰" },
        { t: "让我一个人静一静", e: "🌙" },
        { t: "安静地待在我身边", e: "🪑" },
        { t: "帮我一起解决问题", e: "🧩" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "还有别的方式吗？",
      maxOther: 30
    },
    {
      id: "soothe",
      tag: "关于哄我",
      label: "惹你生气时最管用的一招",
      titleLines: ["如果惹你生气了，", "哪一招对你最管用？"],
      desc: "提前记好，以后少走弯路。",
      type: "single",
      options: [
        { t: "先认错，再抱抱", e: "🙇" },
        { t: "写小作文认真道歉", e: "📝" },
        { t: "带我去吃好吃的", e: "🍲" },
        { t: "买花或者小礼物", e: "💐" },
        { t: "带我去玩一圈", e: "🎠" },
        { t: "别讲道理，先听我说", e: "👂" },
        { t: "给我一点时间缓一缓", e: "⏳" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "你的专属哄法是什么？",
      maxOther: 30
    },
    {
      id: "travel",
      tag: "关于远方",
      label: "现在最想去的地方",
      titleLines: ["如果现在就能出发，", "你最想去哪里？"],
      desc: "选一个最想和我一起去的地方。",
      type: "single",
      options: [
        { t: "海边看日落", e: "🌊" },
        { t: "雪山", e: "🏔️" },
        { t: "古镇慢游", e: "🏮" },
        { t: "海岛潜水", e: "🏝️" },
        { t: "游乐园 / 迪士尼", e: "🎡" },
        { t: "城市漫步", e: "🚶" },
        { t: "露营看星星", e: "⛺" },
        { t: "回一趟家", e: "🏠" },
        { t: "其他", e: "✏️", other: true }
      ],
      allowOther: true,
      otherPlaceholder: "还有哪里？",
      maxOther: 24
    },
    {
      id: "hobbies",
      tag: "关于你的日常",
      label: "最近喜欢的事",
      titleLines: ["最近在听什么、看什么，", "或者迷上了什么？"],
      desc: "一首歌、一部剧、一件小事都可以，我想记下来。",
      type: "text",
      textLabel: "说一个具体的吧",
      textPlaceholder: "比如：单曲循环的那首歌 / 在追的剧 / 新迷上的爱好",
      maxText: 60
    },
    {
      id: "wish",
      tag: "关于 2027",
      label: "2027 想一起完成的小事",
      titleLines: ["2027 年，", "最想和我一起完成的一件小事是？"],
      desc: "不用很大，一件会让人期待的小事就好。",
      type: "long",
      textLabel: "写给 2027 的我们",
      textPlaceholder: "比如：一起看一次日出、养一只猫、去一次海边、存下一笔旅行基金…",
      maxText: 120
    },
    {
      id: "last",
      tag: "关于悄悄话",
      label: "最想对我说的一句话",
      titleLines: ["最后，", "此刻最想对我说什么？"],
      desc: "不用很长，想到什么就写什么。",
      type: "long",
      textLabel: "悄悄话",
      textPlaceholder: "写给我，也写给新的一年。",
      maxText: 100
    }
  ];

  var TOTAL = QUESTIONS.length;
  var STORAGE_KEY = "wl2027:v1";
  var OWN_KEY = "wl2027:mine";
  var MUSIC_KEY = "wl2027:music";
  var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function $(id) { return document.getElementById(id); }

  var el = {
    landing: $("landingView"),
    letter: $("letterView"),
    quiz: $("quizView"),
    result: $("resultView"),

    musicBtn: $("musicBtn"),
    openEnvelopeBtn: $("openEnvelopeBtn"),
    envelope: $("envelope"),
    envTo: $("envTo"),
    envRecipient: $("envRecipient"),
    landingFrom: $("landingFrom"),
    countdown: $("countdown"),

    letterTo: $("letterTo"),
    letterFrom: $("letterFrom"),
    letterDate: $("letterDate"),
    startBtn: $("startBtn"),
    startBtnLabel: $("startBtnLabel"),
    restartBtn: $("restartBtn"),

    quizStep: $("quizStep"),
    progressBar: $("progressBar"),
    progressFill: $("progressFill"),
    progressStar: $("progressStar"),
    qCard: $("qCard"),
    qTag: $("qTag"),
    qCount: $("qCount"),
    qTitle: $("qTitle"),
    qDesc: $("qDesc"),
    qOptions: $("qOptions"),
    qTextWrap: $("qTextWrap"),
    qTextLabel: $("qTextLabel"),
    qText: $("qText"),
    qCounter: $("qCounter"),
    qError: $("qError"),
    qExtraWrap: $("qExtraWrap"),
    qExtraLabel: $("qExtraLabel"),
    qExtra: $("qExtra"),
    qExtraCounter: $("qExtraCounter"),
    prevBtn: $("prevBtn"),
    prevLabel: $("prevLabel"),
    skipBtn: $("skipBtn"),
    nextBtn: $("nextBtn"),
    nextLabel: $("nextLabel"),

    resultOverline: $("resultOverline"),
    resultTitle: $("resultTitle"),
    resultSub: $("resultSub"),
    wishOverline: $("wishOverline"),
    wishTitle: $("wishTitle"),
    wishDate: $("wishDate"),
    wishList: $("wishList"),
    wishSign: $("wishSign"),
    signRow: $("signRow"),
    signInput: $("signInput"),
    primaryAction: $("primaryAction"),
    saveCardBtn: $("saveCardBtn"),
    copyTextBtn: $("copyTextBtn"),
    shareNote: $("shareNote"),
    resultFootSign: $("resultFootSign"),

    cardModal: $("cardModal"),
    cardModalTitle: $("cardModalTitle"),
    cardImage: $("cardImage"),
    downloadCard: $("downloadCard"),
    copyModal: $("copyModal"),
    copyModalTitle: $("copyModalTitle"),
    copyModalHint: $("copyModalHint"),
    copyLink: $("copyLink"),
    copyAgainBtn: $("copyAgainBtn"),
    toast: $("toast"),
    starfield: $("starfield"),
    fx: $("fx")
  };

  var state = {
    answers: {},
    index: 0,
    signature: "",
    at: null,
    started: false,
    finished: false,
    returnToResult: false,
    editIndex: -1,
    owner: false,
    currentRaw: "",
    payload: null,
    view: "landing",
    envelopeOpen: false,
    autoTimer: null,
    accepted: false
  };

  /* ============================================================
     Small helpers
     ============================================================ */

  function pad2(n) { return n < 10 ? "0" + n : String(n); }

  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* private mode / full */ }
  }

  function storeRemove(key) {
    try { window.localStorage.removeItem(key); } catch (err) { /* ignore */ }
  }

  function clearAutoTimer() {
    if (state.autoTimer) {
      window.clearTimeout(state.autoTimer);
      state.autoTimer = null;
    }
  }

  function getOtherLabel(q) {
    if (!q.allowOther) return "";
    if (q.options) {
      for (var i = 0; i < q.options.length; i += 1) {
        if (q.options[i].other) return q.options[i].t;
      }
    }
    return "其他";
  }

  function toBase64Url(text) {
    var bytes = new TextEncoder().encode(text);
    var binary = "";
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64Url(text) {
    var normalized = text.replace(/-/g, "+").replace(/_/g, "/");
    while (normalized.length % 4) normalized += "=";
    var binary = atob(normalized);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function formatDate(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return "";
    return d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月 " + d.getDate() + " 日 " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }

  function displayName() {
    return (state.signature || "").trim() || CONFIG.toName || "她";
  }

  function signDisplay() {
    return (state.signature || "").trim() || CONFIG.toName || CONFIG.defaultSign;
  }

  function fromDisplayName() {
    return CONFIG.fromName || "爱你的我";
  }

  function getOtherPicked(q, ans) {
    var other = getOtherLabel(q);
    return !!(ans && q.allowOther && other && ans.picked && ans.picked.indexOf(other) !== -1);
  }

  function maxForCurrentText(q) {
    if (q.type === "text" || q.type === "long") return q.maxText || 120;
    if (q.allowOther) return q.maxOther || 30;
    return 30;
  }

  /* ============================================================
     Answer model
     ============================================================ */

  function normalizeAnswer(ans) {
    if (!ans || typeof ans !== "object") return { picked: [], text: "" };
    return {
      picked: Array.isArray(ans.picked) ? ans.picked.filter(function (v) { return typeof v === "string"; }) : [],
      text: typeof ans.text === "string" ? ans.text : ""
    };
  }

  function ensureAnswer(q) {
    var ans = normalizeAnswer(state.answers[q.id]);
    state.answers[q.id] = ans;
    return ans;
  }

  function isComplete(q, ans) {
    if (!ans) return false;
    var picked = ans.picked || [];
    var text = typeof ans.text === "string" ? ans.text.trim() : "";
    var other = getOtherLabel(q);
    if (q.allowOther && other && picked.indexOf(other) !== -1 && !text) return false;
    if (q.type === "text" || q.type === "long") return !!text;
    if (q.extraText) return picked.length > 0 || !!text;
    return picked.length > 0;
  }

  function hasAttempt(q, ans) {
    if (!ans) return false;
    var picked = ans.picked || [];
    var text = typeof ans.text === "string" ? ans.text.trim() : "";
    if (q.type === "text" || q.type === "long") return !!text;
    return picked.length > 0 || !!text;
  }

  function answerParts(q, ans) {
    if (!ans) return [];
    var text = typeof ans.text === "string" ? ans.text.trim() : "";
    if (q.type === "text" || q.type === "long") return text ? [text] : [];
    var picked = Array.isArray(ans.picked) ? ans.picked.slice() : [];
    var other = getOtherLabel(q);
    var parts = [];
    picked.forEach(function (label) {
      if (q.allowOther && label === other) {
        if (text) parts.push(text);
      } else {
        parts.push(label);
      }
    });
    if (q.extraText && text) parts.push(text);
    return parts;
  }

  function answerText(q, ans) {
    var parts = answerParts(q, ans);
    return parts.length ? parts.join("、") : "先保密";
  }

  function sanitizeAnswers(raw) {
    var out = {};
    QUESTIONS.forEach(function (q) {
      var value = raw && raw[q.id];
      if (!value || typeof value !== "object") {
        out[q.id] = null;
        return;
      }
      var picked = [];
      if (Array.isArray(value.picked)) {
        value.picked.forEach(function (v) {
          if (typeof v !== "string") return;
          if (q.options && q.options.some(function (o) { return o.t === v; })) picked.push(v);
        });
      }
      out[q.id] = {
        picked: picked,
        text: typeof value.text === "string" ? value.text.slice(0, 160) : ""
      };
    });
    return out;
  }

  function stateFromPayload(payload) {
    var answers = {};
    QUESTIONS.forEach(function (q) {
      var arr = payload && payload.a ? payload.a[q.id] : null;
      if (!Array.isArray(arr) || !arr.length) {
        answers[q.id] = null;
        return;
      }
      if (q.type === "text" || q.type === "long") {
        answers[q.id] = { picked: [], text: arr.join("\n").slice(0, 300) };
        return;
      }
      var picked = [];
      var texts = [];
      arr.forEach(function (value) {
        if (typeof value !== "string") return;
        var val = value.slice(0, 300);
        var opt = null;
        if (q.options) {
          for (var i = 0; i < q.options.length; i += 1) {
            if (q.options[i].t === val) { opt = q.options[i]; break; }
          }
        }
        if (opt) picked.push(val);
        else if (val.trim()) texts.push(val);
      });
      var other = getOtherLabel(q);
      if (q.allowOther && texts.length && picked.indexOf(other) === -1) picked.push(other);
      answers[q.id] = { picked: picked, text: texts.join(" ") };
    });
    return answers;
  }

  function buildPayload() {
    var a = {};
    QUESTIONS.forEach(function (q) {
      var parts = answerParts(q, state.answers[q.id]);
      if (parts.length) a[q.id] = parts;
    });
    var signature = (state.signature || "").replace(/\s+/g, " ").trim().slice(0, 12);
    return {
      v: 1,
      at: state.at || Date.now(),
      by: signature,
      a: a
    };
  }

  function encodePayload(payload) {
    return toBase64Url(JSON.stringify(payload));
  }

  function decodePayload(raw) {
    if (!raw || typeof raw !== "string") return null;
    try {
      var data = JSON.parse(fromBase64Url(raw));
      if (!data || data.v !== 1 || !data.a || typeof data.a !== "object") return null;
      var a = {};
      QUESTIONS.forEach(function (q) {
        var arr = data.a[q.id];
        if (Array.isArray(arr)) {
          var vals = arr.filter(function (v) { return typeof v === "string" && v.trim(); }).map(function (v) { return v.slice(0, 300); });
          if (vals.length) a[q.id] = vals;
        }
      });
      return {
        v: 1,
        at: typeof data.at === "number" && isFinite(data.at) ? data.at : Date.now(),
        by: typeof data.by === "string" ? data.by.slice(0, 24) : "",
        a: a
      };
    } catch (err) {
      return null;
    }
  }

  function applyPayload(payload) {
    state.answers = stateFromPayload(payload);
    state.signature = payload.by || "";
    state.at = payload.at;
    state.payload = payload;
  }

  function resultBaseUrl() {
    return window.location.href.split("#")[0];
  }

  function setResultHash(raw) {
    var url = resultBaseUrl() + "#r=" + raw;
    try {
      window.history.replaceState(null, "", url);
    } catch (err) {
      try { window.location.hash = "r=" + raw; } catch (err2) { /* ignore */ }
    }
  }

  function clearResultHash() {
    try {
      window.history.replaceState(null, "", resultBaseUrl());
    } catch (err) {
      try { window.location.hash = ""; } catch (err2) { /* ignore */ }
    }
  }

  function saveProgress() {
    storeSet(STORAGE_KEY, JSON.stringify({
      v: 1,
      answers: state.answers,
      index: state.index,
      signature: state.signature,
      at: state.at,
      started: state.started,
      finished: state.finished,
      returnToResult: state.returnToResult,
      editIndex: state.editIndex
    }));
  }

  function loadProgress() {
    var raw = storeGet(STORAGE_KEY);
    if (!raw) return;
    try {
      var saved = JSON.parse(raw);
      if (!saved || saved.v !== 1) return;
      state.answers = sanitizeAnswers(saved.answers || {});
      state.index = Math.max(0, Math.min(TOTAL - 1, parseInt(saved.index, 10) || 0));
      state.signature = typeof saved.signature === "string" ? saved.signature.slice(0, 12) : "";
      state.at = typeof saved.at === "number" && isFinite(saved.at) ? saved.at : null;
      state.started = !!saved.started;
      state.finished = !!saved.finished;
      state.returnToResult = !!saved.returnToResult;
      state.editIndex = parseInt(saved.editIndex, 10) || -1;
    } catch (err) { /* corrupted saved data */ }
  }

  function resetQuizState() {
    clearAutoTimer();
    state.answers = {};
    state.index = 0;
    state.signature = "";
    state.at = null;
    state.started = false;
    state.finished = false;
    state.returnToResult = false;
    state.editIndex = -1;
    state.accepted = false;
  }

  function hasAnyAnswer() {
    for (var i = 0; i < QUESTIONS.length; i += 1) {
      if (answerParts(QUESTIONS[i], state.answers[QUESTIONS[i].id]).length) return true;
    }
    return false;
  }

  /* ============================================================
     Static setup
     ============================================================ */

  function applyConfig() {
    el.envTo.textContent = CONFIG.toName || "亲爱的你";
    el.envRecipient.textContent = CONFIG.toName || "我最喜欢的你";
    el.letterTo.textContent = CONFIG.toName || "你";
    el.landingFrom.textContent = fromDisplayName();
    el.letterFrom.textContent = fromDisplayName();
    el.letterDate.textContent = (CONFIG.year - 1) + " 年 12 月 31 日";
    el.wishSign.textContent = signDisplay();
  }

  function updateLetterButtons() {
    var resume = state.started || state.finished || state.returnToResult || hasAnyAnswer();
    if (state.finished) el.startBtnLabel.textContent = "查看心愿单";
    else if (resume) el.startBtnLabel.textContent = "继续回答";
    else el.startBtnLabel.textContent = "开始回答";
    el.restartBtn.hidden = !resume;
  }

  function updateCountdown() {
    var target = new Date(CONFIG.year, 0, 1, 0, 0, 0);
    var diff = target.getTime() - Date.now();
    if (diff <= 0) {
      el.countdown.textContent = CONFIG.year + " 已经来啦，愿所有心愿都慢慢实现。";
      return false;
    }
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor(diff / 3600000) % 24;
    var minutes = Math.floor(diff / 60000) % 60;
    var seconds = Math.floor(diff / 1000) % 60;
    el.countdown.innerHTML = "距离 " + CONFIG.year + " 还有 <b>" + days + "</b> 天 <i>" + pad2(hours) + "</i><span class=\"dots\">:</span><i>" + pad2(minutes) + "</i><span class=\"dots\">:</span><i>" + pad2(seconds) + "</i>";
    return true;
  }

  function makeSky() {
    if (!el.starfield) return;
    var count = window.innerWidth < 600 ? 46 : 84;
    for (var i = 0; i < count; i += 1) {
      var star = document.createElement("span");
      var size = 0.7 + Math.random() * 1.9;
      star.className = "star";
      star.style.left = (Math.random() * 98 + 1).toFixed(2) + "%";
      star.style.top = (Math.random() * 96 + 1).toFixed(2) + "%";
      star.style.width = size.toFixed(2) + "px";
      star.style.height = size.toFixed(2) + "px";
      star.style.animationDuration = (2.4 + Math.random() * 3.8).toFixed(2) + "s";
      star.style.animationDelay = (-Math.random() * 6).toFixed(2) + "s";
      if (Math.random() < 0.18) star.style.background = "#f5d9aa";
      if (Math.random() < 0.12) star.style.boxShadow = "0 0 8px rgba(245, 217, 170, 0.75)";
      el.starfield.appendChild(star);
    }
  }

  function showView(name, options) {
    var views = { landing: el.landing, letter: el.letter, quiz: el.quiz, result: el.result };
    var target = views[name];
    if (!target) return;
    Object.keys(views).forEach(function (key) {
      views[key].hidden = key !== name;
    });
    target.classList.remove("is-entering");
    void target.offsetWidth;
    if (!options || options.enter !== false) target.classList.add("is-entering");
    document.body.dataset.view = name;
    state.view = name;
    window.scrollTo(0, 0);
    if (name === "landing") document.title = "跨年心愿来信 · 想更懂你一点";
    else if (name === "letter") document.title = "写给" + (CONFIG.toName || "亲爱的你") + " · 跨年心愿来信";
    else if (name === "quiz") document.title = "跨年心愿来信 · 小问答";
  }

  /* ============================================================
     Opening the envelope
     ============================================================ */

  function openEnvelope() {
    if (state.envelopeOpen) return;
    state.envelopeOpen = true;
    el.openEnvelopeBtn.disabled = true;
    el.openEnvelopeBtn.classList.add("is-opening");
    startMusicOnOpen();
    if (window.Fireworks && window.Fireworks.celebrate) window.Fireworks.celebrate(false);
    window.setTimeout(function () {
      updateLetterButtons();
      showView("letter");
    }, reducedMotion ? 240 : 1050);
  }

  function startOrResume() {
    if (state.finished && !state.returnToResult) {
      state.owner = true;
      state.at = state.at || Date.now();
      state.payload = buildPayload();
      state.currentRaw = encodePayload(state.payload);
      setResultHash(state.currentRaw);
      storeSet(OWN_KEY, state.currentRaw);
      saveProgress();
      renderResultView();
      showView("result");
      return;
    }
    if (!state.started) {
      state.started = true;
      state.index = 0;
    }
    saveProgress();
    showView("quiz", { enter: false });
    renderQuestion(state.index, null);
  }

  function restartQuiz() {
    if (!window.confirm("之前写下的答案会被清空，确定要重新开始吗？")) return;
    resetQuizState();
    clearResultHash();
    storeRemove(OWN_KEY);
    state.started = true;
    state.index = 0;
    saveProgress();
    showView("quiz", { enter: false });
    renderQuestion(0, "next");
  }

  /* ============================================================
     Question rendering
     ============================================================ */

  function updateCounter(input, counter, max) {
    if (!input || !counter) return;
    var length = Array.from(input.value || "").length;
    counter.textContent = length + " / " + (max || 0);
  }

  function autoGrow(input) {
    if (!input || input.hidden) return;
    input.style.height = "auto";
    var next = Math.min(input.scrollHeight, 205);
    input.style.height = next + "px";
    input.style.overflowY = input.scrollHeight > 205 ? "auto" : "hidden";
  }

  function setChipStates(q, ans) {
    var picked = ans && ans.picked ? ans.picked : [];
    var chips = el.qOptions.querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i += 1) {
      var selected = picked.indexOf(chips[i].dataset.value) !== -1;
      chips[i].setAttribute("aria-pressed", selected ? "true" : "false");
    }
  }

  function configureFields(q, ans) {
    var isTextType = q.type === "text" || q.type === "long";
    var otherPicked = getOtherPicked(q, ans);
    var other = getOtherLabel(q);

    el.qError.hidden = true;
    el.qText.classList.remove("is-error");

    if (isTextType) {
      el.qTextWrap.hidden = false;
      el.qTextLabel.textContent = q.textLabel || "写下你的答案";
      el.qText.placeholder = q.textPlaceholder || "";
      el.qText.maxLength = q.maxText || 120;
      el.qText.rows = q.type === "long" ? 3 : 1;
      el.qText.value = ans ? (ans.text || "") : "";
    } else if (q.allowOther) {
      el.qTextWrap.hidden = !otherPicked;
      el.qTextLabel.textContent = "你的答案";
      el.qText.placeholder = q.otherPlaceholder || "写在这里…";
      el.qText.maxLength = q.maxOther || 24;
      el.qText.rows = 1;
      el.qText.value = otherPicked && ans ? (ans.text || "") : "";
    } else {
      el.qTextWrap.hidden = true;
      el.qText.value = "";
    }

    if (q.extraText) {
      el.qExtraWrap.hidden = false;
      el.qExtraLabel.textContent = q.extraText.label || "";
      el.qExtra.placeholder = q.extraText.placeholder || "";
      el.qExtra.maxLength = q.extraText.max || 30;
      el.qExtra.value = ans ? (ans.text || "") : "";
    } else {
      el.qExtraWrap.hidden = true;
      el.qExtra.value = "";
    }

    updateCounter(el.qText, el.qCounter, maxForCurrentText(q));
    updateCounter(el.qExtra, el.qExtraCounter, q.extraText ? q.extraText.max : 30);

    if (!el.qTextWrap.hidden) {
      window.requestAnimationFrame(function () { autoGrow(el.qText); });
    }
  }

  function updateNextState() {
    var q = QUESTIONS[state.index];
    var ans = state.answers[q.id];
    el.nextBtn.disabled = !hasAttempt(q, ans);
  }

  function syncChoiceFields(q, ans) {
    setChipStates(q, ans);
    var otherPicked = getOtherPicked(q, ans);
    if (q.allowOther) {
      el.qTextWrap.hidden = !otherPicked;
      el.qText.value = otherPicked && ans ? (ans.text || "") : "";
      if (otherPicked) {
        window.requestAnimationFrame(function () { autoGrow(el.qText); });
      }
    }
    if (q.extraText) {
      el.qExtra.value = ans ? (ans.text || "") : "";
    }
    updateCounter(el.qText, el.qCounter, maxForCurrentText(q));
    updateCounter(el.qExtra, el.qExtraCounter, q.extraText ? q.extraText.max : 30);
    el.qError.hidden = true;
    el.qText.classList.remove("is-error");
    updateNextState();
  }

  function renderQuestion(index, direction) {
    if (index < 0) index = 0;
    if (index > TOTAL - 1) index = TOTAL - 1;
    state.index = index;
    clearAutoTimer();
    var q = QUESTIONS[index];
    var ans = state.answers[q.id] || null;

    el.qTag.textContent = q.tag;
    el.qCount.textContent = "QUESTION " + pad2(index + 1);
    el.qTitle.textContent = "";
    q.titleLines.forEach(function (line, i) {
      if (i > 0) el.qTitle.appendChild(document.createElement("br"));
      el.qTitle.appendChild(document.createTextNode(line));
    });
    el.qDesc.textContent = q.desc || "";

    el.qOptions.innerHTML = "";
    if (q.options && q.options.length) {
      el.qOptions.hidden = false;
      q.options.forEach(function (opt) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip";
        chip.dataset.value = opt.t;
        chip.setAttribute("aria-pressed", "false");
        if (opt.e) {
          var emoji = document.createElement("span");
          emoji.className = "chip-e";
          emoji.setAttribute("aria-hidden", "true");
          emoji.textContent = opt.e;
          chip.appendChild(emoji);
        }
        var text = document.createElement("span");
        text.className = "chip-t";
        text.textContent = opt.t;
        chip.appendChild(text);
        var tick = document.createElement("span");
        tick.className = "chip-tick";
        tick.setAttribute("aria-hidden", "true");
        tick.textContent = "✓";
        chip.appendChild(tick);
        chip.addEventListener("click", function () { chooseOption(opt.t); });
        el.qOptions.appendChild(chip);
      });
    } else {
      el.qOptions.hidden = true;
    }

    configureFields(q, ans);
    setChipStates(q, ans);

    el.quizStep.innerHTML = "Q " + pad2(index + 1) + " <i>/ " + TOTAL + "</i>";
    el.progressBar.setAttribute("aria-valuemax", String(TOTAL));
    el.progressBar.setAttribute("aria-valuenow", String(index + 1));
    var percent = ((index + 1) / TOTAL) * 100;
    el.progressFill.style.width = percent + "%";
    el.progressStar.style.left = percent + "%";

    if (state.returnToResult) {
      el.prevLabel.textContent = "返回心愿单";
      el.nextLabel.textContent = "保存";
    } else {
      el.prevLabel.textContent = index === 0 ? "返回信里" : "上一题";
      el.nextLabel.textContent = index === TOTAL - 1 ? "写好了" : "下一题";
    }

    el.qCard.classList.remove("is-next", "is-prev");
    if (direction === "next" || direction === "prev") {
      void el.qCard.offsetWidth;
      el.qCard.classList.add(direction === "prev" ? "is-prev" : "is-next");
    }

    document.title = "Q" + pad2(index + 1) + " / " + TOTAL + " · 跨年心愿来信";
    updateNextState();
    window.scrollTo(0, 0);
    window.setTimeout(function () {
      if (state.view === "quiz") {
        try { el.qTitle.focus({ preventScroll: true }); } catch (err) { /* old browsers */ }
      }
    }, reducedMotion ? 30 : 90);
  }

  function chooseOption(label) {
    var q = QUESTIONS[state.index];
    var ans = ensureAnswer(q);
    var other = getOtherLabel(q);
    if (q.type === "single") {
      ans.picked = [label];
      if (label !== other) ans.text = "";
    } else {
      var at = ans.picked.indexOf(label);
      if (at === -1) ans.picked.push(label);
      else ans.picked.splice(at, 1);
      if (label === other && at !== -1) ans.text = "";
    }
    state.answers[q.id] = ans;
    saveProgress();
    syncChoiceFields(q, ans);
    if (q.type === "single" && label !== other) scheduleAutoAdvance();
  }

  function scheduleAutoAdvance() {
    clearAutoTimer();
    state.autoTimer = window.setTimeout(function () {
      state.autoTimer = null;
      if (state.view === "quiz") goNext();
    }, reducedMotion ? 70 : 420);
  }

  function onQuestionTextInput() {
    var q = QUESTIONS[state.index];
    var ans = ensureAnswer(q);
    ans.text = el.qText.value;
    state.answers[q.id] = ans;
    saveProgress();
    updateCounter(el.qText, el.qCounter, maxForCurrentText(q));
    el.qError.hidden = true;
    el.qText.classList.remove("is-error");
    autoGrow(el.qText);
    updateNextState();
  }

  function onQuestionExtraInput() {
    var q = QUESTIONS[state.index];
    if (!q.extraText) return;
    var ans = ensureAnswer(q);
    ans.text = el.qExtra.value;
    state.answers[q.id] = ans;
    saveProgress();
    updateCounter(el.qExtra, el.qExtraCounter, q.extraText.max);
    updateNextState();
  }

  function showQuestionError(q) {
    var ans = state.answers[q.id] || null;
    var other = getOtherLabel(q);
    var text = ans && typeof ans.text === "string" ? ans.text.trim() : "";
    var message = "";
    if (q.allowOther && ans && other && ans.picked.indexOf(other) !== -1 && !text) {
      message = "选了「其他」，就再写一句吧。";
    } else if (q.type === "text" || q.type === "long") {
      message = "写一点再继续吧，或者点「先保密」也可以。";
    } else {
      message = "先选一个答案，或者点「先保密」也可以。";
    }
    el.qError.textContent = message;
    el.qError.hidden = false;
    el.qText.classList.add("is-error");
    try { el.qText.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
  }

  function goNext() {
    clearAutoTimer();
    var q = QUESTIONS[state.index];
    var ans = state.answers[q.id] || null;
    if (!isComplete(q, ans)) {
      showQuestionError(q);
      return;
    }
    if (state.returnToResult || state.index >= TOTAL - 1) {
      finishQuiz();
      return;
    }
    state.index += 1;
    saveProgress();
    renderQuestion(state.index, "next");
  }

  function skipCurrent() {
    clearAutoTimer();
    var q = QUESTIONS[state.index];
    state.answers[q.id] = null;
    saveProgress();
    if (state.returnToResult || state.index >= TOTAL - 1) {
      finishQuiz();
      return;
    }
    state.index += 1;
    renderQuestion(state.index, "next");
  }

  function goPrev() {
    clearAutoTimer();
    if (state.returnToResult) {
      finishQuiz();
      return;
    }
    if (state.index === 0) {
      updateLetterButtons();
      showView("letter");
      return;
    }
    state.index -= 1;
    saveProgress();
    renderQuestion(state.index, "prev");
  }

  function editQuestion(index) {
    if (!state.owner) return;
    clearAutoTimer();
    state.returnToResult = true;
    state.editIndex = index;
    state.index = index;
    state.finished = false;
    clearResultHash();
    saveProgress();
    showView("quiz", { enter: false });
    renderQuestion(index, "next");
  }

  function finishQuiz() {
    clearAutoTimer();
    state.started = true;
    state.finished = true;
    state.returnToResult = false;
    state.editIndex = -1;
    state.owner = true;
    state.accepted = false;
    state.at = Date.now();
    state.payload = buildPayload();
    state.currentRaw = encodePayload(state.payload);
    setResultHash(state.currentRaw);
    storeSet(OWN_KEY, state.currentRaw);
    saveProgress();
    renderResultView();
    showView("result");
    if (window.Fireworks && window.Fireworks.celebrate) window.Fireworks.celebrate(false);
  }

  /* ============================================================
     Result view
     ============================================================ */

  var SERIF_STACK = '"Songti SC","STSong","Noto Serif CJK SC","Noto Serif SC","SimSun",Georgia,serif';
  var SANS_STACK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
  var HAND_STACK = '"Kaiti SC","STKaiti","KaiTi","FangSong","Songti SC",serif';
  var LATIN_STACK = 'Georgia,"Times New Roman",serif';

  function renderResultView() {
    var owner = !!state.owner;
    el.result.classList.toggle("is-viewer", !owner);

    el.resultOverline.textContent = "2027 · WISHLIST";
    el.resultTitle.textContent = owner ? "心愿单写好啦。" : "她把心愿单，交给你了。";
    el.resultSub.textContent = owner
      ? "看看有没有记错。确认以后，把这张心愿单交给 TA 吧。"
      : "她把关于自己的小秘密，都认真写进了这张心愿单。2027，请照着这份清单，好好爱她。";

    el.wishOverline.textContent = "NEW YEAR'S WISHLIST";
    el.wishTitle.textContent = owner ? "你的 2027 心愿单" : displayName() + "的 2027 心愿单";
    el.wishDate.textContent = "写于 " + formatDate(state.at);

    el.wishList.innerHTML = "";
    QUESTIONS.forEach(function (q, index) {
      var li = document.createElement("li");
      li.className = "wish-item";
      li.dataset.qid = q.id;

      var num = document.createElement("span");
      num.className = "wish-num";
      num.textContent = pad2(index + 1);

      var body = document.createElement("div");
      body.className = "wish-body";

      var label = document.createElement("p");
      label.className = "wish-label";
      label.textContent = q.label;

      var answer = document.createElement("p");
      answer.className = "wish-answer";
      var parts = answerParts(q, state.answers[q.id]);
      if (parts.length) {
        answer.textContent = parts.join("、");
      } else {
        answer.textContent = "先保密";
        answer.classList.add("is-skipped");
      }

      body.appendChild(label);
      body.appendChild(answer);
      li.appendChild(num);
      li.appendChild(body);

      if (owner) {
        var edit = document.createElement("button");
        edit.type = "button";
        edit.className = "wish-edit";
        edit.textContent = "修改";
        edit.setAttribute("aria-label", "修改第 " + (index + 1) + " 题：" + q.label);
        edit.addEventListener("click", function () { editQuestion(index); });
        li.appendChild(edit);
      }

      el.wishList.appendChild(li);
    });

    el.wishSign.textContent = signDisplay();
    el.signRow.hidden = !owner;
    if (owner) el.signInput.value = state.signature;

    el.primaryAction.textContent = owner ? "发送给 TA" : "收下这份心愿 ✦";
    el.primaryAction.classList.remove("is-accepted");
    el.primaryAction.disabled = false;
    state.accepted = false;

    var inWeChat = /MicroMessenger/i.test(navigator.userAgent || "");
    if (owner) {
      el.shareNote.innerHTML = inWeChat
        ? "点 <strong>发送给 TA</strong>，或点右上角 <strong>···</strong> → 发送给朋友。答案只装在链接里，不会上传到服务器。"
        : "点 <strong>发送给 TA</strong>，也可以复制这一页的链接发给 TA。答案只装在链接里，不会上传到服务器。";
    } else {
      el.shareNote.innerHTML = "答案只装在链接里，不会上传到任何服务器。把它收好，慢慢兑现吧。";
    }

    el.resultFootSign.textContent = (owner ? "FOR · " : "TO · ") + fromDisplayName();
    document.title = owner ? "我的 2027 心愿单" : displayName() + "的 2027 心愿单";
  }

  function refreshPayloadForShare() {
    state.payload = buildPayload();
    state.currentRaw = encodePayload(state.payload);
    if (state.owner) {
      setResultHash(state.currentRaw);
      storeSet(OWN_KEY, state.currentRaw);
      saveProgress();
    }
  }

  function onSignatureInput() {
    if (!state.owner) return;
    state.signature = el.signInput.value.slice(0, 12);
    state.payload = buildPayload();
    state.currentRaw = encodePayload(state.payload);
    setResultHash(state.currentRaw);
    storeSet(OWN_KEY, state.currentRaw);
    saveProgress();
    el.wishSign.textContent = signDisplay();
  }

  function buildPlainText() {
    var lines = [];
    lines.push(state.owner ? "我的 2027 心愿单" : displayName() + "的 2027 心愿单");
    lines.push("");
    QUESTIONS.forEach(function (q, index) {
      lines.push((index + 1) + ". " + q.label);
      lines.push(answerText(q, state.answers[q.id]));
      lines.push("");
    });
    lines.push("—— " + signDisplay());
    return lines.join("\n");
  }

  function copyPlainText() {
    var text = buildPlainText();
    copyText(text).then(function (ok) {
      if (ok) showToast("文字版已复制");
      else openCopyModal("复制文字版", "长按下面的文字全选复制，发给 TA。", text);
    });
  }

  function acceptWishlist() {
    if (state.accepted) return;
    state.accepted = true;
    el.primaryAction.textContent = "已收下这份心愿";
    el.primaryAction.classList.add("is-accepted");
    if (window.Fireworks && window.Fireworks.celebrate) window.Fireworks.celebrate(true);
    showToast("收下啦。2027，请多指教。", 3600);
  }

  function onPrimaryAction() {
    if (state.owner) shareResult();
    else acceptWishlist();
  }

  /* ============================================================
     Sharing
     ============================================================ */

  function shareResult() {
    if (!state.owner) return;
    refreshPayloadForShare();
    var url = resultBaseUrl() + "#r=" + state.currentRaw;
    var title = "我的 2027 心愿单";
    var text = "我的 2027 心愿单写好啦，交给你查收 ✉️";
    var nav = window.navigator || {};

    if (nav.share) {
      var promise;
      try {
        promise = nav.share({ title: title, text: text, url: url });
      } catch (err) {
        copyResultLink(url);
        return;
      }
      if (promise && promise.then) {
        promise.then(function () {
          showToast("心愿单已经交出去啦", 2400);
        }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          copyResultLink(url);
        });
      }
      return;
    }

    copyResultLink(url);
  }

  function copyResultLink(url) {
    copyText(url).then(function (ok) {
      if (ok) showToast("回传链接已复制，去微信粘贴发给 TA 吧", 3400);
      else openCopyModal("复制回传链接", "长按下面的链接全选复制，然后去微信粘贴发给 TA。", url);
    });
  }

  /* ============================================================
     Result poster (canvas image)
     ============================================================ */

  function roundRectPath(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function seededRandom(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var r = Math.imul(t ^ (t >>> 15), t | 1);
      r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    var paragraphs = String(text).split(/\r?\n/);
    var output = [];
    paragraphs.forEach(function (paragraph) {
      if (!paragraph.length) {
        output.push("");
        return;
      }
      var tokens;
      if (window.Intl && window.Intl.Segmenter) {
        var segmenter = new window.Intl.Segmenter("zh-CN", { granularity: "grapheme" });
        tokens = Array.from(segmenter.segment(paragraph), function (part) { return part.segment; });
      } else {
        tokens = Array.from(paragraph);
      }
      var line = "";
      tokens.forEach(function (token) {
        var test = line + token;
        if (line && ctx.measureText(test).width > maxWidth) {
          output.push(line);
          line = token;
        } else {
          line = test;
        }
      });
      if (line) output.push(line);
    });
    return output.length ? output : [""];
  }

  function drawTrackedText(ctx, text, x, y, spacing, color, font) {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    var cursor = x;
    var chars = Array.from(text);
    chars.forEach(function (ch) {
      ctx.fillText(ch, cursor, y);
      cursor += ctx.measureText(ch).width + spacing;
    });
    ctx.restore();
  }

  function drawSeal(ctx, cx, cy, r) {
    ctx.save();
    var gradient = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
    gradient.addColorStop(0, "#e7957e");
    gradient.addColorStop(0.55, "#c86f59");
    gradient.addColorStop(1, "#9e473c");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,244,228,0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,244,228,0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fff4e4";
    ctx.font = "500 26px " + SERIF_STACK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("2027", cx, cy + 1);
    ctx.restore();
  }

  function buildPosterImage() {
    var W = 1080;
    var paperX = 46;
    var paperY = 64;
    var paperW = W - paperX * 2;
    var contentX = 132;
    var contentW = W - contentX - 132;

    var titleText = state.owner ? "我的 2027 心愿单" : displayName() + "的 2027 心愿单";
    var measure = document.createElement("canvas").getContext("2d");
    var titleSize = 58;
    var maxTitleW = contentW - 104;
    function titleFont() { return "500 " + titleSize + "px " + SERIF_STACK; }

    while (titleSize > 34) {
      measure.font = titleFont();
      if (measure.measureText(titleText).width <= maxTitleW) break;
      titleSize -= 4;
    }
    measure.font = titleFont();
    var titleLines = wrapCanvasText(measure, titleText, maxTitleW);
    var titleLineH = Math.round(titleSize * 1.28);

    var overlineTop = 120;
    var titleTop = 166;
    var dateTop = titleTop + titleLines.length * titleLineH + 14;
    var dividerY = dateTop + 56;
    var itemsTop = dividerY + 46;

    var labelFont = "600 27px " + SANS_STACK;
    var answerFont = "400 35px " + SERIF_STACK;
    var labelLineH = 38;
    var answerLineH = 54;

    var layout = [];
    var y = itemsTop;
    QUESTIONS.forEach(function (q) {
      var answer = answerText(q, state.answers[q.id]);
      measure.font = labelFont;
      var labelLines = wrapCanvasText(measure, q.label, contentW - 64);
      measure.font = answerFont;
      var answerLines = wrapCanvasText(measure, answer, contentW);
      var labelH = labelLines.length * labelLineH;
      var answerTop = y + labelH + 8;
      layout.push({
        labelLines: labelLines,
        answerLines: answerLines,
        labelTop: y,
        answerTop: answerTop,
        skipped: answer === "先保密"
      });
      y = answerTop + answerLines.length * answerLineH + 38;
    });

    var footerTop = y + 6;
    var H = footerTop + 280;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#070b1f");
    bg.addColorStop(0.45, "#131b3e");
    bg.addColorStop(1, "#070a1b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var glow1 = ctx.createRadialGradient(W * 0.12, H * 0.08, 0, W * 0.12, H * 0.08, W * 0.8);
    glow1.addColorStop(0, "rgba(95,115,217,0.35)");
    glow1.addColorStop(0.5, "rgba(70,85,180,0.07)");
    glow1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    var glow2 = ctx.createRadialGradient(W * 0.9, H * 0.85, 0, W * 0.9, H * 0.85, W * 0.7);
    glow2.addColorStop(0, "rgba(193,111,104,0.2)");
    glow2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    var rand = seededRandom(20261231);
    for (var s = 0; s < 140; s += 1) {
      var sx = rand() * W;
      var sy = rand() * H;
      var sr = 0.7 + rand() * 1.8;
      ctx.globalAlpha = 0.18 + rand() * 0.55;
      ctx.fillStyle = rand() < 0.2 ? "#f2d5a0" : "#fff7e8";
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 50;
    ctx.shadowOffsetY = 24;
    var paperGradient = ctx.createLinearGradient(0, paperY, 0, H - paperY);
    paperGradient.addColorStop(0, "#fffaf0");
    paperGradient.addColorStop(0.55, "#faf2e3");
    paperGradient.addColorStop(1, "#f0e4d0");
    ctx.fillStyle = paperGradient;
    roundRectPath(ctx, paperX, paperY, paperW, H - paperY * 2, 36);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(180,139,88,0.35)";
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, paperX + 18, paperY + 18, paperW - 36, H - (paperY + 18) * 2, 26);
    ctx.stroke();

    drawTrackedText(ctx, "2027 · NEW YEAR'S WISHLIST", contentX, overlineTop, 3.2, "#a8845b", "500 21px " + LATIN_STACK);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#232a50";
    ctx.font = titleFont();
    titleLines.forEach(function (line, i) {
      ctx.fillText(line, contentX, titleTop + i * titleLineH);
    });

    ctx.font = "400 21px " + SANS_STACK;
    ctx.fillStyle = "rgba(69,62,84,0.72)";
    ctx.fillText("写于 " + formatDate(state.at), contentX, dateTop);

    drawSeal(ctx, W - 178, 162, 48);

    ctx.strokeStyle = "rgba(180,139,88,0.42)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(contentX, dividerY);
    ctx.lineTo(W - 132, dividerY);
    ctx.stroke();

    layout.forEach(function (item, i) {
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.font = "600 25px " + LATIN_STACK;
      ctx.fillStyle = "#c59a5e";
      ctx.fillText(pad2(i + 1), contentX, item.labelTop);
      ctx.font = labelFont;
      ctx.fillStyle = "#7b5c38";
      item.labelLines.forEach(function (line, li) {
        ctx.fillText(line, contentX + 62, item.labelTop + li * labelLineH);
      });
      ctx.font = answerFont;
      ctx.fillStyle = item.skipped ? "#9a8770" : "#242a4e";
      item.answerLines.forEach(function (line, li) {
        ctx.fillText(line, contentX, item.answerTop + li * answerLineH);
      });
    });

    ctx.strokeStyle = "rgba(180,139,88,0.42)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(contentX, footerTop);
    ctx.lineTo(W - 132, footerTop);
    ctx.stroke();

    ctx.font = "500 50px " + HAND_STACK;
    ctx.fillStyle = "#3a4169";
    ctx.textBaseline = "top";
    ctx.fillText("—— " + signDisplay(), contentX, footerTop + 56);

    ctx.font = "400 20px " + SANS_STACK;
    ctx.fillStyle = "rgba(100,83,63,0.65)";
    ctx.fillText((CONFIG.year - 1) + " → " + CONFIG.year + " · 认真收好的心愿", contentX, footerTop + 150);

    ctx.fillStyle = "rgba(197,154,94,0.55)";
    ctx.font = "24px " + SERIF_STACK;
    ctx.textAlign = "right";
    ctx.fillText("✦", W - 132, footerTop + 148);
    ctx.textAlign = "left";

    return canvas.toDataURL("image/jpeg", 0.92);
  }

  function onSaveCard() {
    if (el.saveCardBtn.disabled) return;
    var original = el.saveCardBtn.textContent;
    el.saveCardBtn.disabled = true;
    el.saveCardBtn.textContent = "生成中…";
    window.setTimeout(function () {
      try {
        var dataUrl = buildPosterImage();
        el.cardImage.src = dataUrl;
        el.cardImage.alt = (state.owner ? "我的" : displayName() + "的") + " 2027 心愿单图片";
        el.downloadCard.href = dataUrl;
        el.downloadCard.setAttribute("download", "2027-wishlist.jpg");
        el.cardModalTitle.textContent = state.owner ? "你的 2027 心愿单" : displayName() + "的 2027 心愿单";
        openModal("cardModal", el.cardModal.querySelector(".modal-close"));
      } catch (err) {
        showToast("心愿卡生成失败了，先试试复制文字版吧", 3600);
      } finally {
        el.saveCardBtn.disabled = false;
        el.saveCardBtn.textContent = original;
      }
    }, 50);
  }

  /* ============================================================
     Toast, copy, modals
     ============================================================ */

  var activeModal = null;
  var lastFocus = null;
  var toastTimer = null;
  var musicPref = storeGet(MUSIC_KEY);

  function showToast(message, duration) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.toast.classList.remove("is-show");
    }, duration || 2800);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    area.style.top = "0";
    area.style.opacity = "0";
    area.style.fontSize = "16px";
    var previous = document.activeElement;
    document.body.appendChild(area);
    var ok = false;
    try {
      area.focus();
      area.select();
      area.setSelectionRange(0, area.value.length);
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    if (previous && previous.focus) {
      try { previous.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }, function () {
        return legacyCopy(text);
      });
    }
    try {
      return Promise.resolve(legacyCopy(text));
    } catch (err) {
      return Promise.resolve(false);
    }
  }

  function openModal(id, focusTarget, selectAll) {
    var modal = document.getElementById(id);
    if (!modal) return;
    if (activeModal && activeModal !== modal) activeModal.hidden = true;
    activeModal = modal;
    lastFocus = document.activeElement;
    modal.hidden = false;
    var app = document.getElementById("app");
    if (app) app.setAttribute("inert", "");
    if (el.musicBtn) el.musicBtn.setAttribute("inert", "");
    window.setTimeout(function () {
      if (activeModal !== modal) return;
      var target = focusTarget || modal.querySelector(".modal-close");
      if (target && target.focus) {
        try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
      }
      if (selectAll && target && target.select) {
        try { target.select(); } catch (err) { /* ignore */ }
      }
    }, 90);
  }

  function closeModal() {
    if (!activeModal) return;
    var previous = lastFocus;
    activeModal.hidden = true;
    activeModal = null;
    var app = document.getElementById("app");
    if (app) app.removeAttribute("inert");
    if (el.musicBtn) el.musicBtn.removeAttribute("inert");
    lastFocus = null;
    if (previous && previous.focus) {
      try { previous.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
  }

  function openCopyModal(title, hint, value) {
    el.copyModalTitle.textContent = title;
    el.copyModalHint.textContent = hint;
    el.copyLink.value = value;
    openModal("copyModal", el.copyLink, true);
    window.setTimeout(function () {
      if (!activeModal) return;
      try { el.copyLink.focus(); el.copyLink.select(); } catch (err) { /* ignore */ }
    }, 120);
  }

  function retryCopy() {
    copyText(el.copyLink.value).then(function (ok) {
      if (ok) {
        closeModal();
        showToast("复制成功");
      } else {
        showToast("还是没有复制成功，长按文字全选复制吧", 3200);
        try { el.copyLink.focus(); el.copyLink.select(); } catch (err) { /* ignore */ }
      }
    });
  }

  function handleKeydown(event) {
    if (!activeModal) return;
    if (event.key === "Escape" || event.key === "Esc") {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    var nodes = activeModal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled])');
    var list = Array.prototype.slice.call(nodes);
    if (!list.length) {
      event.preventDefault();
      return;
    }
    var first = list[0];
    var last = list[list.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ============================================================
     Fireworks (canvas, behind everything)
     ============================================================ */

  var Fireworks = (function () {
    var canvas = null;
    var ctx = null;
    var width = 0;
    var height = 0;
    var dpr = 1;
    var particles = [];
    var raf = 0;
    var lastFrame = 0;
    var autoTimer = null;
    var COLORS = ["#f4d9a4", "#f6c3b4", "#fff1de", "#b7c9ff", "#e7b07a", "#ffd4c6"];

    function resize() {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function startLoop() {
      if (raf) return;
      lastFrame = window.performance && window.performance.now ? window.performance.now() : Date.now();
      raf = window.requestAnimationFrame(frame);
    }

    function burst(cx, cy, count, power) {
      if (reducedMotion || !ctx) return;
      var n = count || (width < 600 ? 38 : 54);
      var p = power || 1;
      var sizeScale = width < 600 ? 0.72 : 1;
      for (var i = 0; i < n; i += 1) {
        var angle = Math.random() * Math.PI * 2;
        var speed = (36 + Math.random() * 158) * sizeScale * p;
        var life = 1.15 + Math.random() * 1.1;
        particles.push({
          x: cx, y: cy, px: cx, py: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: life, maxLife: life,
          size: 1.1 + Math.random() * 1.9,
          color: COLORS[Math.floor(Math.random() * COLORS.length)]
        });
      }
      startLoop();
    }

    function frame(now) {
      if (!ctx) { raf = 0; return; }
      var dt = (now - lastFrame) / 1000;
      if (!(dt > 0) || dt > 0.06) dt = 0.016;
      lastFrame = now;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      var next = [];
      for (var i = 0; i < particles.length; i += 1) {
        var particle = particles[i];
        particle.life -= dt;
        if (particle.life <= 0) continue;
        particle.px = particle.x;
        particle.py = particle.y;
        particle.vx *= 0.985;
        particle.vy = particle.vy * 0.985 + 36 * dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        ctx.globalAlpha = Math.max(0, Math.min(1, particle.life / particle.maxLife)) * 0.9;
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = particle.size;
        ctx.beginPath();
        ctx.moveTo(particle.px, particle.py);
        ctx.lineTo(particle.x, particle.y);
        ctx.stroke();
        next.push(particle);
      }
      particles = next;
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (particles.length) {
        raf = window.requestAnimationFrame(frame);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, width, height);
      }
    }

    function autoBurst() {
      if (document.hidden) return;
      var view = document.body.dataset.view;
      if (view !== "landing" && view !== "result") return;
      if (document.querySelector(".modal:not([hidden])")) return;
      burst(width * (0.18 + Math.random() * 0.64), height * (0.1 + Math.random() * 0.3), width < 600 ? 24 : 34, 0.78);
    }

    function celebrate(big) {
      if (reducedMotion) return;
      var points = big
        ? [[0.24, 0.3], [0.74, 0.26], [0.5, 0.17]]
        : [[0.26, 0.28], [0.72, 0.25]];
      points.forEach(function (point, index) {
        window.setTimeout(function () {
          burst(width * point[0], height * point[1], big ? 60 : 34, big ? 1.1 : 0.9);
        }, index * (big ? 230 : 300));
      });
    }

    function init() {
      canvas = el.fx;
      if (!canvas || !canvas.getContext) return;
      ctx = canvas.getContext("2d");
      if (!ctx) return;
      resize();
      window.addEventListener("resize", resize);
      if (!reducedMotion) {
        window.setTimeout(function () {
          if (!autoTimer) autoTimer = window.setInterval(autoBurst, 6200);
        }, 2600);
      }
    }

    return { init: init, celebrate: celebrate };
  })();
  window.Fireworks = Fireworks;

  /* ============================================================
     Music (Web Audio, no external files)
     ============================================================ */

  var Music = (function () {
    var Ctor = window.AudioContext || window.webkitAudioContext;
    var ctx = null;
    var master = null;
    var timer = null;
    var playing = false;
    var step = 0;
    var padStep = 0;
    var nextTime = 0;
    var padNextTime = 0;
    var BEAT = 0.62;
    var SEQ = [
      [69, 0.5], [76, 0.5], [81, 1], [78, 0.5], [76, 0.5], [73, 1],
      [74, 0.5], [76, 0.5], [78, 1], [76, 0.5], [73, 0.5], [71, 1],
      [69, 0.5], [73, 0.5], [76, 1], [78, 0.5], [81, 0.5], [76, 1],
      [73, 0.5], [71, 0.5], [69, 2], [0, 1],
      [71, 0.5], [74, 0.5], [76, 1], [73, 0.5], [71, 0.5], [69, 1],
      [73, 0.5], [76, 0.5], [78, 1], [81, 0.5], [78, 0.5], [76, 1],
      [74, 0.5], [73, 0.5], [71, 1], [73, 0.5], [71, 0.5], [69, 1],
      [71, 0.5], [69, 0.5], [69, 2], [0, 1]
    ];
    var PAD = [45, 45, 50, 50, 47, 47, 52, 52];

    function freq(note) {
      return 440 * Math.pow(2, (note - 69) / 12);
    }

    function createContext() {
      if (!Ctor) return false;
      if (ctx) return true;
      ctx = new Ctor();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
      return true;
    }

    function tone(note, when, duration, level, type) {
      var oscillator = ctx.createOscillator();
      var gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(freq(note), when);
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(Math.max(level, 0.0002), when + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(when);
      oscillator.stop(when + duration + 0.06);
    }

    function padTone(note, when, duration, level) {
      var oscillator = ctx.createOscillator();
      var gain = ctx.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(freq(note), when);
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(Math.max(level, 0.0002), when + 0.45);
      gain.gain.setValueAtTime(Math.max(level, 0.0002), when + duration - 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(when);
      oscillator.stop(when + duration + 0.08);
    }

    function scheduleNote(note, when, beats) {
      if (!note) return;
      var length = beats * BEAT;
      tone(note, when, length + 0.42, 0.22, "triangle");
      tone(note + 12, when, length + 0.18, 0.045, "sine");
    }

    function schedulePad(note, when, beats) {
      var length = beats * BEAT + 0.5;
      padTone(note, when, length, 0.055);
      padTone(note + 7, when, length, 0.022);
      padTone(note + 12, when, length, 0.012);
    }

    function tick() {
      if (!playing || !ctx) return;
      var horizon = ctx.currentTime + 1.35;
      var guard = 0;
      while (nextTime < horizon && guard < 60) {
        var item = SEQ[step % SEQ.length];
        scheduleNote(item[0], nextTime, item[1]);
        nextTime += item[1] * BEAT;
        step += 1;
        guard += 1;
      }
      while (padNextTime < horizon && guard < 90) {
        schedulePad(PAD[padStep % PAD.length], padNextTime, 4);
        padNextTime += 4 * BEAT;
        padStep += 1;
        guard += 1;
      }
    }

    function start() {
      if (!Ctor) return false;
      try {
        if (!createContext()) return false;
        if (ctx.state === "suspended" && ctx.resume) ctx.resume();
        if (playing) return true;
        playing = true;
        step = 0;
        padStep = 0;
        nextTime = ctx.currentTime + 0.12;
        padNextTime = nextTime;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.6);
        tick();
        timer = window.setInterval(tick, 250);
        return true;
      } catch (err) {
        playing = false;
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
        return false;
      }
    }

    function stop() {
      if (!playing && !ctx) return;
      playing = false;
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (ctx) {
        var old = ctx;
        ctx = null;
        master = null;
        try {
          if (old.close) old.close();
        } catch (err) { /* ignore */ }
      }
    }

    return {
      supported: !!Ctor,
      start: start,
      stop: stop,
      isPlaying: function () { return playing; }
    };
  })();

  function setMusicUI(on) {
    if (!el.musicBtn) return;
    el.musicBtn.classList.toggle("is-on", !!on);
    el.musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    el.musicBtn.setAttribute("aria-label", on ? "关闭背景音乐" : "播放背景音乐");
  }

  function startMusicOnOpen() {
    if (!Music.supported) return;
    if (musicPref === "off") {
      setMusicUI(false);
      return;
    }
    var ok = Music.start();
    if (ok) setMusicUI(true);
  }

  function toggleMusic() {
    if (!Music.supported) {
      showToast("这台设备暂时不能播放背景音乐");
      return;
    }
    if (Music.isPlaying()) {
      Music.stop();
      musicPref = "off";
      storeSet(MUSIC_KEY, "off");
      setMusicUI(false);
    } else {
      var ok = Music.start();
      if (ok) {
        musicPref = "on";
        storeSet(MUSIC_KEY, "on");
        setMusicUI(true);
      } else {
        showToast("音乐没有响起来，再点一次试试");
      }
    }
  }

  /* ============================================================
     Events and startup
     ============================================================ */

  function bindEvents() {
    el.openEnvelopeBtn.addEventListener("click", openEnvelope);
    el.startBtn.addEventListener("click", startOrResume);
    el.restartBtn.addEventListener("click", restartQuiz);
    el.nextBtn.addEventListener("click", goNext);
    el.prevBtn.addEventListener("click", goPrev);
    el.skipBtn.addEventListener("click", skipCurrent);
    el.qText.addEventListener("input", onQuestionTextInput);
    el.qExtra.addEventListener("input", onQuestionExtraInput);
    el.qText.addEventListener("keydown", function (event) {
      if ((event.key === "Enter" || event.keyCode === 13) && !event.shiftKey && !event.isComposing) {
        var q = QUESTIONS[state.index];
        if (q && q.type !== "long") {
          event.preventDefault();
          if (!el.nextBtn.disabled) goNext();
        }
      }
    });
    el.qExtra.addEventListener("keydown", function (event) {
      if ((event.key === "Enter" || event.keyCode === 13) && !event.isComposing) {
        event.preventDefault();
        if (!el.nextBtn.disabled) goNext();
      }
    });
    el.signInput.addEventListener("input", onSignatureInput);
    el.primaryAction.addEventListener("click", onPrimaryAction);
    el.saveCardBtn.addEventListener("click", onSaveCard);
    el.copyTextBtn.addEventListener("click", copyPlainText);
    el.copyAgainBtn.addEventListener("click", retryCopy);
    el.musicBtn.addEventListener("click", toggleMusic);

    var closers = document.querySelectorAll("[data-close]");
    Array.prototype.forEach.call(closers, function (node) {
      node.addEventListener("click", function (event) {
        event.preventDefault();
        closeModal();
      });
    });
    document.addEventListener("keydown", handleKeydown);
  }

  function init() {
    applyConfig();
    makeSky();
    Fireworks.init();

    if (!Music.supported) {
      el.musicBtn.hidden = true;
    } else {
      setMusicUI(false);
    }

    loadProgress();
    bindEvents();

    var countdownTimer = window.setInterval(function () {
      if (!updateCountdown()) window.clearInterval(countdownTimer);
    }, 1000);
    updateCountdown();

    var hash = window.location.hash || "";
    var startupToast = "";
    if (hash.indexOf("#r=") === 0) {
      var raw = hash.slice(3);
      var payload = decodePayload(raw);
      if (payload) {
        state.owner = storeGet(OWN_KEY) === raw;
        applyPayload(payload);
        state.currentRaw = raw;
        state.returnToResult = false;
        state.editIndex = -1;
        state.accepted = false;
        if (state.owner) {
          state.started = true;
          state.finished = true;
          saveProgress();
        }
        renderResultView();
        showView("result");
        if (!state.owner) {
          window.setTimeout(function () {
            if (window.Fireworks) window.Fireworks.celebrate(false);
          }, 700);
        }
        return;
      }
      clearResultHash();
      startupToast = "这份心愿单的链接好像不完整，重新打开试试吧。";
    }

    updateLetterButtons();
    showView("landing");
    if (startupToast) showToast(startupToast, 3800);
  }

  init();
})();
