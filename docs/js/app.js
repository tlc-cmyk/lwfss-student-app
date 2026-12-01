(function () {
  "use strict";

  var subjectChoiceShown = false;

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

  function showAppShell(session) {
    var gate = $("gate");
    var app = $("app");
    if (gate) gate.classList.add("hidden");
    if (app) app.classList.remove("hidden");
    renderWho(session);
    ensureSubjectChoice();
  }

  function onAuthed() {
    var session = getSession();
    if (!session || !session.role) return;
    showAppShell(session);
  }

  function initNav() {
    var nav = document.querySelector(".app-nav");
    if (!nav) return;
    nav.addEventListener("click", function (ev) {
      var tab = ev.target.closest(".app-nav-tab");
      if (!tab) return;
      var name = tab.getAttribute("data-panel");
      if (name) showPanel(name);
    });
  }

  function init() {
    document.addEventListener("schooladmin:authed", onAuthed);
    window.addEventListener("schooladmin:authed", onAuthed);
    initNav();
    if (getSession() && getSession().role) onAuthed();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
