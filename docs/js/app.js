(function () {
  "use strict";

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

  function showAppShell(session) {
    var gate = $("gate");
    var app = $("app");
    if (gate) gate.classList.add("hidden");
    if (app) app.classList.remove("hidden");
    renderWho(session);
    if (window.SchoolAdminSubjectChoice && typeof SchoolAdminSubjectChoice.show === "function") {
      SchoolAdminSubjectChoice.show();
    }
  }

  function onAuthed() {
    var session = getSession();
    if (!session || !session.role) return;
    showAppShell(session);
  }

  function init() {
    document.addEventListener("schooladmin:authed", onAuthed);
    window.addEventListener("schooladmin:authed", onAuthed);
    if (getSession() && getSession().role) onAuthed();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
