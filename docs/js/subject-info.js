(function () {
  "use strict";

  var ACADEMIC_YEAR = "2026-2027";
  var BLOCK_TITLE = { x1: "X1 選修一", x2: "X2 選修二", x3: "X3 選修三" };
  var MEDIUM_FULL = { cmi: "中文修讀", emi: "英文修讀" };

  var listLoaded = false;
  var subjects = [];
  var lastFocus = null;

  function isJointSchoolSubject(s) {
    var code = s && s.code;
    return code === "x3_music" || code === "x3_pe";
  }

  function $(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function officialHref(url) {
    try {
      var u = new URL(String(url).replace(/ /g, "%20"));
      u.pathname = u.pathname.split("/").map(function (seg) {
        try {
          seg = decodeURIComponent(seg);
        } catch (err) {}
        return encodeURIComponent(seg);
      }).join("/");
      return u.toString();
    } catch (e) {
      return encodeURI(url);
    }
  }

  function getClient() {
    var auth = window.SchoolAdminAuth;
    return (auth && auth.getClient && auth.getClient()) || window.__supabaseClient || null;
  }

  function dataBag() {
    return window.LWFSS_SUBJECT_INFO_DATA || { curricula: {}, codeToCurriculum: {} };
  }

  function curriculumKeyFor(subjectOrCode) {
    var code = typeof subjectOrCode === "string"
      ? subjectOrCode
      : (subjectOrCode && subjectOrCode.code) || "";
    var map = dataBag().codeToCurriculum || {};
    if (map[code]) return map[code];
    var subj = typeof subjectOrCode === "object" ? subjectOrCode : null;
    if (subj && subj.pair_group && dataBag().curricula[subj.pair_group]) {
      return subj.pair_group;
    }
    return "";
  }

  function curriculumOf(subjectOrCode) {
    var key = curriculumKeyFor(subjectOrCode);
    return (dataBag().curricula || {})[key] || null;
  }

  function findSubject(code) {
    var i;
    for (i = 0; i < subjects.length; i++) {
      if (subjects[i].code === code) return subjects[i];
    }
    return { code: code, display_name: code, block: "", medium: "", is_apl: false };
  }

  function staticCatalog() {
    var list = dataBag().subjectsCatalog;
    return Array.isArray(list) ? list.slice() : [];
  }

  function isSignedIn() {
    var auth = window.SchoolAdminAuth;
    var s = (auth && auth.getSession && auth.getSession()) || window.__schoolAdminSession || null;
    return !!(s && s.role);
  }

  async function ensureSubjects() {
    if (subjects.length) return subjects;
    var exposed = window.SchoolAdminSubjectChoice;
    if (exposed && typeof exposed.getSubjects === "function") {
      var cached = exposed.getSubjects();
      if (cached && cached.length) {
        subjects = cached.slice();
        return subjects;
      }
    }
    var client = getClient();
    // Guests (public #subjects link) cannot read the table under RLS; use the static copy.
    if (client && isSignedIn()) {
      try {
        var res = await client
          .from("subject_choice_subjects")
          .select("code, academic_year, block, display_name, sort_order, is_apl, medium, pair_group")
          .eq("academic_year", ACADEMIC_YEAR)
          .order("block", { ascending: true })
          .order("sort_order", { ascending: true });
        if (!res.error && res.data && res.data.length) {
          subjects = res.data;
          return subjects;
        }
      } catch (e) { /* fall back to static catalog */ }
    }
    subjects = staticCatalog();
    return subjects;
  }

  function subjectsByBlock(block) {
    return subjects.filter(function (s) { return s.block === block; });
  }

  function followsMathsLanguage(s) {
    return !!(s && s.code === "x3_m2");
  }

  function mediumLabel(s) {
    if (followsMathsLanguage(s)) return "";
    return MEDIUM_FULL[s && s.medium] || "";
  }

  function mediumBadge(s) {
    var lab = mediumLabel(s);
    if (!lab) return "";
    var short = s.medium === "cmi" ? "中" : (s.medium === "emi" ? "英" : "");
    return '<span class="sc-medium sc-medium-' + escapeHtml(s.medium) + '">' +
      escapeHtml(short || lab) + "</span>";
  }

  function mathsLangFollowNote(s) {
    if (!followsMathsLanguage(s)) return "";
    return '<span class="sc-m2-lang-note">必須與數學科必修部份相同語言</span>';
  }

  var SAMPLE_PAPER_LABEL = "DSE 模擬試卷（Sample Paper）";

  function usesBothCurriculumLanguages(curr, subject) {
    return !!(curr && curr.showBothLanguages) || followsMathsLanguage(subject);
  }

  function curriculumLinks(curr, subject) {
    if (!curr) return [];
    var cmi = curr.linksCmi || [];
    var emi = curr.linksEmi || [];
    if (usesBothCurriculumLanguages(curr, subject)) return cmi.concat(emi);
    var medium = (subject && subject.medium) || "";
    if (medium === "emi") return emi;
    if (medium === "cmi") return cmi;
    return [];
  }

  function linksNoteFor(curr, subject) {
    if (!curr) return "";
    if (usesBothCurriculumLanguages(curr, subject)) return curr.linksNote || "";
    var medium = (subject && subject.medium) || "";
    if (medium === "emi" && curr.linksNoteEmi) return curr.linksNoteEmi;
    if (medium === "cmi" && curr.linksNoteCmi) return curr.linksNoteCmi;
    return curr.linksNote || "";
  }

  function samplePaperEntries(curr, subject) {
    var out = { entries: [], note: "" };
    if (!curr) return out;
    var papers = curr.samplePapers || {};
    if (usesBothCurriculumLanguages(curr, subject)) {
      ["cmi", "emi"].forEach(function (m) {
        var e = papers[m];
        if (e && e.url) {
          out.entries.push({
            url: e.url,
            label: SAMPLE_PAPER_LABEL + (m === "cmi" ? "（中文版）" : "（英文版）")
          });
        }
        if (e && e.note) out.note = out.note ? (out.note + e.note) : e.note;
      });
      if (!out.note) out.note = curr.samplePaperNote || "";
      return out;
    }
    var medium = (subject && subject.medium) || "";
    var entry = papers[medium] || null;
    if (entry && entry.url) {
      out.entries.push({ url: entry.url, label: SAMPLE_PAPER_LABEL });
    }
    out.note = (entry && entry.note) || curr.samplePaperNote || "";
    return out;
  }

  function renderLinks(curr, subject) {
    var items = curriculumLinks(curr, subject).map(function (lnk) {
      return '<li><a href="' + escapeHtml(officialHref(lnk.url)) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(lnk.label) + "</a></li>";
    });
    var sp = samplePaperEntries(curr, subject);
    sp.entries.forEach(function (e) {
      items.push('<li><a href="' + escapeHtml(officialHref(e.url)) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(e.label) + "</a></li>");
    });
    var html = "";
    if (items.length) {
      html += '<h3 class="si-h">官方課程文件及模擬試卷</h3><ul class="si-links">' + items.join("") + "</ul>";
    } else {
      html += '<p class="si-empty">未有已核對的官方課程文件連結。</p>';
    }
    var docNote = linksNoteFor(curr, subject);
    if (docNote) {
      html += '<p class="si-sample-note">' + escapeHtml(docNote) + "</p>";
    }
    if (sp.note) {
      html += '<p class="si-sample-note">' + escapeHtml(sp.note) + "</p>";
    }
    return html;
  }

  function renderSheet(subject) {
    var curr = curriculumOf(subject);
    var blockLab = BLOCK_TITLE[subject.block] || (subject.block ? String(subject.block).toUpperCase() : "");
    var medium = mediumLabel(subject);
    var official = curr && curr.officialName ? curr.officialName : "";
    var apl = !!(subject.is_apl || (curr && curr.isApl));
    var joint = !apl && isJointSchoolSubject(subject);
    var aplClass = apl ? " si-apl" : (joint ? " si-joint" : "");
    var html = '<div class="si-sheet-inner' + aplClass + '">';
    html += '<p class="si-kicker">中四選修科目簡介 · ' + escapeHtml(ACADEMIC_YEAR) + " 學年選科</p>";
    html += '<h2 class="si-title" id="si-sheet-title">' + escapeHtml(subject.display_name || official || "") + "</h2>";
    html += '<p class="si-meta">';
    if (blockLab) html += '<span class="si-pill si-pill-block">' + escapeHtml(blockLab) + "</span>";
    if (medium) html += '<span class="si-pill">' + escapeHtml(medium) + "</span>";
    if (apl) html += '<span class="si-pill si-pill-apl">應用學習（ApL）</span>';
    if (joint) html += '<span class="si-pill si-pill-joint">聯校合辦課程</span>';
    html += "</p>";
    if (followsMathsLanguage(subject)) {
      html += '<p class="si-m2-lang-note">必須與數學科必修部份相同語言</p>';
    }
    if (official && official !== subject.display_name) {
      html += '<p class="si-official">官方課程名稱：' + escapeHtml(official) + "</p>";
    }
    if (curr && curr.aplNote) {
      html += '<p class="si-apl-note">' + escapeHtml(curr.aplNote) + "</p>";
    }
    if (curr && curr.intro) {
      html += '<p class="si-intro">' + escapeHtml(curr.intro) + "</p>";
    } else {
      html += '<p class="si-intro">此科暫未備有已核對的官方課程簡介。請參閱教育局課程文件網頁。</p>';
    }
    html += renderLinks(curr, subject);
    html += '<p class="si-source muted">簡介根據教育局公布的課程及評估指引或應用學習課程資料撮寫，詳情以官方文件為準。</p>';
    html += "</div>";
    return html;
  }

  function renderList() {
    var el = $("subject-info-root");
    if (!el) return;
    var blocks = ["x1", "x2", "x3"].map(function (block) {
      var rows = subjectsByBlock(block).map(function (s) {
        var curr = curriculumOf(s);
        var official = curr && curr.officialName && curr.officialName !== s.display_name
          ? '<p class="si-card-official">官方名稱：' + escapeHtml(curr.officialName) + "</p>"
          : "";
        var teaser = curr && curr.intro
          ? '<p class="si-card-teaser">' + escapeHtml(curr.intro) + "</p>"
          : "";
        var apl = s.is_apl ? " si-apl" : "";
        var joint = (!s.is_apl && isJointSchoolSubject(s)) ? " si-joint" : "";
        return '<li class="si-card' + apl + joint + '">' +
          '<button type="button" class="si-card-open" data-code="' + escapeHtml(s.code) + '">' +
            '<span class="si-card-name">' + escapeHtml(s.display_name) + "</span>" +
            mediumBadge(s) +
            mathsLangFollowNote(s) +
            (s.is_apl ? '<span class="si-pill si-pill-apl">ApL</span>' : "") +
            (joint ? '<span class="si-pill si-pill-joint">聯校</span>' : "") +
          "</button>" +
          official +
          teaser +
          '<p class="si-card-more"><button type="button" class="sc-text-btn si-open-btn" data-code="' +
            escapeHtml(s.code) + '">閱覽簡介及課程文件</button></p>' +
        "</li>";
      }).join("");
      return '<section class="si-block si-block-' + block + '">' +
        '<h3 class="si-block-title">' + escapeHtml(BLOCK_TITLE[block]) + "</h3>" +
        '<ul class="si-card-list">' + rows + "</ul>" +
      "</section>";
    }).join("");

    el.innerHTML =
      '<div class="si-wrap">' +
        '<header class="sc-hero si-hero">' +
          '<h2 class="sc-title">認識科目</h2>' +
          '<p class="sc-subtitle">中四選修科目簡介及教育局課程文件</p>' +
          '<p class="sc-year muted">' + escapeHtml(ACADEMIC_YEAR) +
            " 學年中三升中四 · 共 " + subjects.length + " 科</p>" +
        "</header>" +
        '<p class="si-lead">以下簡介根據教育局公布的課程及評估指引或應用學習課程資料撮寫，方便同學在填寫優次前認識各科。' +
          "點選科目名稱或「閱覽簡介及課程文件」可查看較完整說明及官方連結（於新分頁開啟）。" +
          "正在填表時亦可在選科表按科目旁的「簡介」，無需離開表格。</p>" +
        '<p class="si-lead muted">企會財／BAFS、生物／Biology、經濟／Economics、物理／Physics 為同一課程的中英文班；地理1 與 地理3 為同一科目不同組別。粉紅色科目為應用學習課程（ApL）。綠色科目為聯校合辦課程。</p>' +
        '<div class="si-blocks">' + blocks + "</div>" +
      "</div>";

    el.querySelectorAll("[data-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openSheet(btn.getAttribute("data-code"));
      });
    });
    listLoaded = true;
  }

  function closeSheet() {
    var overlay = $("si-overlay");
    if (overlay) {
      overlay.classList.add("hidden");
      overlay.setAttribute("hidden", "hidden");
      overlay.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("si-overlay-open");
    if (lastFocus && typeof lastFocus.focus === "function") {
      try { lastFocus.focus(); } catch (e) {}
    }
    lastFocus = null;
  }

  function openSheet(code) {
    var overlay = $("si-overlay");
    var body = $("si-overlay-body");
    if (!overlay || !body) return;
    lastFocus = document.activeElement;
    var subject = findSubject(code);
    body.innerHTML = renderSheet(subject);
    overlay.classList.remove("hidden");
    overlay.removeAttribute("hidden");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("si-overlay-open");
    var closeBtn = $("si-overlay-close");
    if (closeBtn) closeBtn.focus();
  }

  function bindOverlayOnce() {
    var overlay = $("si-overlay");
    if (!overlay || overlay.getAttribute("data-bound") === "1") return;
    overlay.setAttribute("data-bound", "1");
    var closeBtn = $("si-overlay-close");
    if (closeBtn) closeBtn.addEventListener("click", closeSheet);
    overlay.addEventListener("click", function (ev) {
      if (ev.target === overlay) closeSheet();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && overlay && !overlay.classList.contains("hidden")) {
        closeSheet();
      }
    });
  }

  async function showList() {
    bindOverlayOnce();
    var el = $("subject-info-root");
    if (!el) return;
    if (!listLoaded) {
      el.innerHTML = '<p class="muted sc-loading">正在載入科目資料…</p>';
    }
    try {
      await ensureSubjects();
      renderList();
    } catch (e) {
      el.innerHTML = '<p class="sc-error">無法載入科目名單。請稍後再試。你仍可稍後從選科表開啟個別科目簡介。</p>';
    }
  }

  async function openByCode(code) {
    bindOverlayOnce();
    try {
      await ensureSubjects();
    } catch (e) {}
    openSheet(code);
  }

  window.LwfssSubjectInfo = {
    showList: showList,
    openByCode: openByCode,
    closeSheet: closeSheet,
    curriculumOf: curriculumOf
  };
})();
