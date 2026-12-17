(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var brand = params.get("brand") || "aquariuz";
  var configUrl = "../" + brand + "/brand.config.json";

  function esc(s) {
    var d = document.createElement("div");
    d.textContent = s == null ? "" : String(s);
    return d.innerHTML;
  }

  fetch(configUrl)
    .then(function (r) {
      if (!r.ok) throw new Error("brand.config.json não encontrado para '" + brand + "' (HTTP " + r.status + ")");
      return r.json();
    })
    .then(function (cfg) {
      var root = document.documentElement.style;
      var t = cfg.theme || {};
      if (t.primary) root.setProperty("--brand-primary", t.primary);
      if (t.accent) root.setProperty("--brand-accent", t.accent);
      if (t.bg) root.setProperty("--brand-bg", t.bg);
      if (t.card) root.setProperty("--brand-card", t.card);
      if (t.line) root.setProperty("--brand-line", t.line);

      document.title = cfg.name + " × Aquariuz — Whitelabel";
      document.getElementById("wl-mark").textContent = cfg.initials || brand.slice(0, 2).toUpperCase();
      document.getElementById("wl-name").textContent = cfg.name || brand;
      document.getElementById("wl-headline").textContent = cfg.headline || "Infraestrutura subterrânea resiliente 6G-Ready";
      document.getElementById("wl-subheadline").textContent = cfg.subheadline || "";
      document.getElementById("wl-footer").textContent = cfg.footer || "© " + (cfg.name || "Aquariuz");

      var badge = document.getElementById("wl-badge");
      badge.textContent = cfg.status || "sandbox";
      badge.setAttribute("data-status", cfg.status || "sandbox");

      var kpis = document.getElementById("wl-kpis");
      kpis.innerHTML = (cfg.kpis || []).map(function (k) {
        return '<div class="wl-kpi"><strong>' + esc(k.value) + '</strong><span>' + esc(k.label) + '</span></div>';
      }).join("");

      var codes = document.getElementById("wl-codes");
      codes.innerHTML = (cfg.codes || []).map(function (c) {
        return '<div class="wl-code"><strong>' + esc(c.title) + '</strong><code>' + esc(c.detail) + '</code></div>';
      }).join("");

      var cross = document.getElementById("wl-cross");
      var findings = cfg.lastCrossFindings || [];
      cross.innerHTML = findings.length
        ? findings.map(function (f) {
            return '<div class="wl-code" data-sev="' + esc(f.severity) + '"><strong>' + esc(f.title) +
              '</strong><code>' + esc(f.detail) + ' — severidade: ' + esc(f.severity) + '</code></div>';
          }).join("")
        : '<div class="wl-code" data-sev="ok"><strong>Sem interferências pendentes</strong><code>Última captura água × energia validada sem conflito.</code></div>';
    })
    .catch(function (err) {
      document.getElementById("wl-subheadline").textContent = "Erro ao carregar marca: " + err.message;
    });
})();
