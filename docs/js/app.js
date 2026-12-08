(function () {
  "use strict";

  var PUBLIC_HASH = "#subjects";
  var subjectChoiceShown = false;
  var guestMode = false;
  var guestChoicePromptShown = false;

  function $(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSession() {
    return (window.SchoolAdminAuth && SchoolAdminAuth.getSession()) || window.__schoolAdminSession || null;
  }

  function isSignedIn() {
    var s = getSession();
    return !!(s && s.role);
  }

  function hashName() {
    var h = String(location.hash || "").replace(/^#/, "");
    try { h = decodeURIComponent(h); } catch (e) { /* keep raw */ }
    return h.trim().toLowerCase();
  }

  function isPublicSubjectsHash() {
    var h = hashName();
    return h === "subjects" || h === "認識科目";
  }

  function setPublicFlag(on) {
    if (on) document.documentElement.setAttribute("data-public-subjects", "1");
    else document.documentElement.removeAttribute("data-public-subjects");
  }

  function setHash(hash) {
    if (location.hash === hash) return;
    try {
      var base = location.pathname + location.search;
      history.replaceState(history.state, "", hash ? base + hash : base);
    } catch (e) {
      if (hash) location.hash = hash;
    }
  }

  function renderWho(session) {
    var el = $("app-who");
    if (!el) return;
    if (!session) {
      el.textContent = "";
      return;
    }
    var name = session.name || "";
    var email = session.email || "";
    var role = session.role === "staff" ? "教職員" : (session.role === "student" ? "學生" : "");
    var html = "";
    if (name) html += '<span class="who-name">' + escapeHtml(name) + "</span>";
    if (email) html += (html ? " · " : "") + '<span class="who-email">' + escapeHtml(email) + "</span>";
    if (role) {
      html += ' <span class="role-badge ' + (session.role || "") + '">' + escapeHtml(role) + "</span>";
    }
    el.innerHTML = html;
  }

  function renderGuestWho() {
    var el = $("app-who");
    if (el) el.innerHTML = '<span class="role-badge guest">訪客</span>';
    var btn = $("sign-out");
    if (btn) {
      btn.textContent = "登入";
      btn.title = "登入";
    }
  }

  function restoreSignedInHeader(session) {
    renderWho(session);
    var btn = $("sign-out");
    if (btn) {
      btn.textContent = "登出";
      btn.title = "登出";
    }
  }

  function showPanel(name) {
    var panels = document.querySelectorAll(".app-panel");
    Array.prototype.forEach.call(panels, function (panel) {
      var on = panel.id === "panel-" + name;
      panel.classList.toggle("hidden", !on);
      if (on) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "hidden");
    });
    var tabs = document.querySelectorAll(".app-nav-tab");
    Array.prototype.forEach.call(tabs, function (tab) {
      var on = tab.getAttribute("data-panel") === name;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (name === "subject-info" && window.LwfssSubjectInfo && typeof LwfssSubjectInfo.showList === "function") {
      LwfssSubjectInfo.showList();
    }
  }

  function ensureSubjectChoice() {
    if (subjectChoiceShown) return;
    if (window.SchoolAdminSubjectChoice && typeof SchoolAdminSubjectChoice.show === "function") {
      subjectChoiceShown = true;
      SchoolAdminSubjectChoice.show();
    }
  }

  function renderGuestChoicePrompt() {
    var root = $("subject-choice-root");
    if (!root || guestChoicePromptShown) return;
    guestChoicePromptShown = true;
    root.innerHTML =
      '<div class="guest-login-card">' +
        "<h2>選科需要登入</h2>" +
        "<p>填寫或查看中四選科優次，請先使用學校 Google 帳戶（@g.lwfss.edu.hk）登入。</p>" +
        '<button type="button" class="btn guest-go-login">前往登入</button>' +
        '<p style="margin-top:14px"><a href="#subjects" class="guest-back-subjects">返回認識科目</a></p>' +
      "</div>";
    var btn = root.querySelector(".guest-go-login");
    if (btn) btn.addEventListener("click", exitGuestToGate);
    var back = root.querySelector(".guest-back-subjects");
    if (back) {
      back.addEventListener("click", function (ev) {
        ev.preventDefault();
        showPanel("subject-info");
      });
    }
  }

  function showAppShell(session) {
    var gate = $("gate");
    var app = $("app");
    if (gate) gate.classList.add("hidden");
    if (app) app.classList.remove("hidden");
    renderWho(session);
    ensureSubjectChoice();
  }

  function enterGuestSubjects() {
    if (isSignedIn()) {
      showPanel("subject-info");
      return;
    }
    guestMode = true;
    setPublicFlag(true);
    var gate = $("gate");
    var app = $("app");
    if (gate) gate.classList.add("hidden");
    if (app) app.classList.remove("hidden");
    renderGuestWho();
    showPanel("subject-info");
  }

  function exitGuestToGate() {
    guestMode = false;
    setPublicFlag(false);
    setHash("");
    var gate = $("gate");
    var app = $("app");
    if (app) app.classList.add("hidden");
    if (gate) gate.classList.remove("hidden");
    var overlay = $("si-overlay");
    if (overlay && window.LwfssSubjectInfo && typeof LwfssSubjectInfo.closeSheet === "function") {
      LwfssSubjectInfo.closeSheet();
    }
    var login = $("supabase-login");
    if (login) {
      try { login.focus(); } catch (e) {}
    }
  }

  function onAuthed() {
    var session = getSession();
    if (!session || !session.role) return;
    var wasGuest = guestMode;
    guestMode = false;
    showAppShell(session);
    restoreSignedInHeader(session);
    if (guestChoicePromptShown) {
      // Replace the guest "please sign in" card with the real subject-choice view.
      guestChoicePromptShown = false;
      subjectChoiceShown = false;
      ensureSubjectChoice();
    }
    if (wasGuest || isPublicSubjectsHash()) {
      showPanel("subject-info");
    }
  }

  function onHashChange() {
    if (isPublicSubjectsHash()) {
      enterGuestSubjects();
      return;
    }
    if (guestMode && !isSignedIn() && !location.hash) {
      exitGuestToGate();
    }
  }

  function initNav() {
    var nav = document.querySelector(".app-nav");
    if (!nav) return;
    nav.addEventListener("click", function (ev) {
      var tab = ev.target.closest(".app-nav-tab");
      if (!tab) return;
      var name = tab.getAttribute("data-panel");
      if (!name) return;
      if (guestMode && !isSignedIn() && name === "subject-choice") {
        showPanel("subject-choice");
        renderGuestChoicePrompt();
        return;
      }
      showPanel(name);
    });
  }

  function init() {
    document.addEventListener("schooladmin:authed", onAuthed);
    window.addEventListener("schooladmin:authed", onAuthed);
    document.addEventListener("lwfss:guest-login", function () {
      if (!isSignedIn()) exitGuestToGate();
    });
    window.addEventListener("hashchange", onHashChange);
    initNav();
    if (isSignedIn()) {
      onAuthed();
    } else if (isPublicSubjectsHash()) {
      enterGuestSubjects();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
