/* Teevexa · Signature Studio
 * Builds email-safe signature HTML (tables + inline styles, absolute image URLs)
 * and copies it as rich text for Gmail, Outlook, and Apple Mail. */
(function () {
  "use strict";

  // Images in a sent email must load from the public site, wherever this page runs.
  var PROD = "https://www.teevexa.com";
  var SITE = PROD;
  var SITE_LABEL = "teevexa.com";
  var STORE_KEY = "teevexa-signature-v1";

  var C = {
    teal: "#00CAE0",
    tealDim: "#099EAE",
    ink: "#0A1620",
    muted: "#5B7679",
    soft: "#BFEFF3",
    amber: "#F59F0A",
    rule: "#E3F3F4",
  };
  var FONT = "Arial,Helvetica,sans-serif";

  var SOCIAL = [
    { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/teevexa" },
    { key: "x", label: "X", url: "https://x.com/teevexa_" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/teevexa" },
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/teevexa" },
    { key: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@teevexa" },
    { key: "youtube", label: "YouTube", url: "https://www.youtube.com/@teevexa" },
  ];
  var PRODUCTS = [
    { name: "TeeFlow", url: "https://www.teevexa.com/products/teeflow" },
    { name: "TeeProof", url: "https://www.teevexa.com/teeproof" },
    { name: "TeeCapture", url: "https://www.teevexa.com/teecapture" },
    { name: "TeeFleet", url: "https://www.teevexa.com/products/teefleet" },
    { name: "TeeDesk", url: "https://www.teevexa.com/teedesk" },
  ];

  var COPY = {
    products: "OUR PRODUCTS",
    book: "Book a meeting",
    chips: { mobile: "M", phone: "T", email: "@", web: "W", location: "L" },
    tagline: "Engineering Technology That Moves Organisations Forward.",
    disclaimer:
      "This email and any attachments are confidential and intended only for the named recipient. If you received it in error, please notify the sender and delete it.",
  };

  /* ── Helpers ─────────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function tel(s) {
    // "+254 712 345 678 ext. 12" -> "+254712345678,12" (comma = pause, then extension)
    var parts = String(s).split(/\s*(?:ext\.?|x|poste)\s*/i);
    var main = parts[0].replace(/[^\d+]/g, "");
    var ext = (parts[1] || "").replace(/\D/g, "");
    return "tel:" + main + (ext ? "," + ext : "");
  }
  function safeUrl(s) {
    s = String(s || "").trim();
    if (!s) return "";
    if (!/^https?:\/\//i.test(s)) s = "https://" + s;
    try {
      var u = new URL(s);
      return u.protocol === "http:" || u.protocol === "https:" ? u.href : "";
    } catch (e) {
      return "";
    }
  }
  function dot(size, color) {
    // One small "notch" from the logo's spiral motif.
    return (
      '<td width="' + size + '" height="' + size + '" bgcolor="' + color + '" style="width:' + size + "px;height:" + size +
      "px;background:" + color + ";border-radius:50%;font-size:0;line-height:0;mso-line-height-rule:exactly;\">&nbsp;</td>"
    );
  }
  function gap(w) {
    return '<td width="' + w + '" style="width:' + w + 'px;font-size:0;line-height:0;">&nbsp;</td>';
  }
  function table(inner, extra) {
    return (
      '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;' +
      (extra || "") + '">' + inner + "</table>"
    );
  }

  function contactRows(d, o) {
    // o: { chipBg, chipFg, text, link }
    var chips = COPY.chips;
    var rows = [];
    function row(chip, html) {
      rows.push(
        "<tr><td style=\"padding:0 0 6px 0;\">" +
          table(
            "<tr>" +
              '<td width="18" height="18" align="center" valign="middle" bgcolor="' + o.chipBg + '" style="width:18px;height:18px;background:' + o.chipBg +
              ";color:" + o.chipFg + ";font-family:" + FONT + ';font-size:10px;font-weight:bold;line-height:18px;text-align:center;mso-line-height-rule:exactly;">' + chip + "</td>" +
              '<td style="padding:0 0 0 9px;font-family:' + FONT + ";font-size:12.5px;line-height:18px;color:" + o.text + ';mso-line-height-rule:exactly;">' + html + "</td>" +
            "</tr>"
          ) +
        "</td></tr>"
      );
    }
    function a(href, label) {
      return '<a href="' + esc(href) + '" style="color:' + o.link + ';text-decoration:none;">' + esc(label) + "</a>";
    }
    if (d.mobile) row(chips.mobile, a(tel(d.mobile), d.mobile));
    if (d.phone) row(chips.phone, a(tel(d.phone), d.phone));
    if (d.email) row(chips.email, a("mailto:" + d.email, d.email));
    row(chips.web, a(SITE, SITE_LABEL));
    if (d.location) row(chips.location, esc(d.location));
    return table(rows.join(""));
  }

  function socialIcons(base, size) {
    return SOCIAL.map(function (s, i) {
      return (
        '<a href="' + s.url + '" style="text-decoration:none;display:inline-block;' + (i ? "margin-left:6px;" : "") + '">' +
        '<img src="' + base + "/mail/icon-" + s.key + '.png" width="' + size + '" height="' + size + '" alt="' + s.label +
        '" style="display:inline-block;border:0;outline:none;width:' + size + "px;height:" + size + 'px;vertical-align:middle;" /></a>'
      );
    }).join("");
  }

  function productLinks(color, sepColor) {
    return PRODUCTS.map(function (p) {
      return '<a href="' + p.url + '" style="color:' + color + ';text-decoration:none;white-space:nowrap;">' + p.name.replace(/ /g, "&nbsp;") + "</a>";
    }).join('<span style="color:' + sepColor + ';">&nbsp;&nbsp;&#9679;&nbsp;&nbsp;</span>');
  }

  function nameLine(d, color, size, pronColor) {
    return (
      '<span style="font-family:' + FONT + ";font-size:" + size + "px;font-weight:bold;color:" + color + ';letter-spacing:-0.2px;">' + esc(d.name) + "</span>" +
      (d.pronouns ? '<span style="font-family:' + FONT + ';font-size:12px;color:' + pronColor + ';">&nbsp;&nbsp;(' + esc(d.pronouns) + ")</span>" : "")
    );
  }

  function companyLine(d) {
    return (d.team ? esc(d.team) + "&nbsp;&nbsp;|&nbsp;&nbsp;" : "") + "Teevexa Ltd";
  }

  function bookButton(d, bg, fg) {
    var url = safeUrl(d.booking);
    if (!url) return "";
    return (
      table(
        '<tr><td bgcolor="' + bg + '" style="background:' + bg + ';border-radius:4px;padding:6px 12px;">' +
          '<a href="' + esc(url) + '" style="font-family:' + FONT + ";font-size:11.5px;font-weight:bold;color:" + fg +
          ';text-decoration:none;letter-spacing:0.3px;">' + esc(COPY.book) + "&nbsp;&rarr;</a></td></tr>",
        "margin-top:4px;"
      )
    );
  }

  function footnotes(d, colorTag, colorDisc) {
    var out = "";
    if (d.tagline) {
      out +=
        '<tr><td style="padding:12px 0 0 0;font-family:' + FONT + ";font-size:11.5px;line-height:16px;font-style:italic;color:" + colorTag + ';">' +
        esc(COPY.tagline) + "</td></tr>";
    }
    if (d.disclaimer) {
      out +=
        '<tr><td style="padding:10px 0 0 0;font-family:' + FONT + ";font-size:9.5px;line-height:13px;color:" + colorDisc + ';max-width:520px;">' +
        esc(COPY.disclaimer) + "</td></tr>";
    }
    return out;
  }

  /* ── Style 1: Signature ─────────────────────────────── */
  function buildSignature(d, base) {
    var head =
      "<tr>" +
        '<td valign="top" width="88" style="width:88px;padding:0 18px 0 0;">' +
          '<a href="' + SITE + '" style="text-decoration:none;"><img src="' + base + '/mail/teevexa-mark.png" width="88" height="88" alt="Teevexa" style="display:block;border:0;outline:none;width:88px;height:88px;" /></a>' +
          table("<tr>" + gap(56) + dot(8, C.amber) + gap(8) + dot(8, C.teal) + "</tr><tr>" + gap(56) + gap(8) + dot(8, C.teal) + gap(8) + "</tr>", "margin-top:8px;") +
        "</td>" +
        '<td valign="top" style="border-left:3px solid ' + C.amber + ';padding:0 0 0 18px;">' +
          table(
            '<tr><td style="padding:0 0 2px 0;line-height:24px;">' + nameLine(d, C.ink, 20, C.muted) + "</td></tr>" +
            '<tr><td style="font-family:' + FONT + ";font-size:13px;line-height:18px;font-weight:bold;color:" + C.tealDim + ';">' + esc(d.title) + "</td></tr>" +
            '<tr><td style="font-family:' + FONT + ";font-size:12px;line-height:18px;color:" + C.muted + ';padding:0 0 10px 0;">' + companyLine(d) + "</td></tr>" +
            "<tr><td>" + contactRows(d, { chipBg: C.teal, chipFg: C.ink, text: C.ink, link: C.ink }) + "</td></tr>" +
            (safeUrl(d.booking) ? "<tr><td>" + bookButton(d, C.amber, "#FFFFFF") + "</td></tr>" : "")
          ) +
        "</td>" +
      "</tr>";

    var band = "";
    if (d.products || d.social) {
      band =
        '<tr><td colspan="2" style="padding:16px 0 0 0;">' +
          table(
            "<tr>" +
              '<td bgcolor="' + C.ink + '" style="background:' + C.ink + ";padding:9px 14px;font-family:" + FONT + ';font-size:11px;line-height:16px;color:#FFFFFF;border-radius:6px 0 0 6px;">' +
                (d.products
                  ? '<span style="color:' + C.amber + ';font-weight:bold;letter-spacing:1.2px;font-size:10px;white-space:nowrap;">' + COPY.products.replace(/ /g, "&nbsp;") + "</span>&nbsp;&nbsp;&nbsp;" + productLinks("#FFFFFF", C.amber)
                  : '<a href="' + SITE + '" style="color:#FFFFFF;text-decoration:none;font-weight:bold;letter-spacing:0.4px;">' + SITE_LABEL + "</a>") +
              "</td>" +
              '<td bgcolor="' + C.ink + '" align="right" style="background:' + C.ink + ';padding:6px 10px;white-space:nowrap;border-radius:0 6px 6px 0;">' +
                (d.social ? socialIcons(base, 22) : "&nbsp;") +
              "</td>" +
            "</tr>",
            "width:100%;"
          ) +
          // Small dots trailing off the band's corner, like the logo's spiral notches.
          table("<tr>" + dot(8, C.amber) + gap(8) + dot(8, C.teal) + "</tr><tr>" + gap(8) + dot(8, C.amber) + gap(8) + "</tr>", "margin:0 0 0 auto;") +
        "</td></tr>";
    }

    return table(head + band + '<tr><td colspan="2">' + table(footnotes(d, C.muted, "#8FA8AA")) + "</td></tr>", "width:auto;max-width:560px;font-family:" + FONT + ";");
  }

  /* ── Style 2: Statement ─────────────────────────────── */
  function buildStatement(d, base) {
    var card =
      '<tr><td bgcolor="' + C.ink + '" style="background:' + C.ink + ';border-radius:16px;padding:20px 22px 16px 22px;">' +
        table(
          "<tr>" +
            '<td valign="top" width="64" style="width:64px;padding:0 16px 0 0;">' +
              '<a href="' + SITE + '" style="text-decoration:none;"><img src="' + base + '/mail/teevexa-mark.png" width="64" height="64" alt="Teevexa" style="display:block;border:0;outline:none;width:64px;height:64px;" /></a>' +
            "</td>" +
            '<td valign="top">' +
              table(
                '<tr><td style="line-height:26px;">' + nameLine(d, C.teal, 22, C.soft) + "</td></tr>" +
                '<tr><td style="font-family:' + FONT + ';font-size:13px;line-height:18px;font-weight:bold;color:#FFFFFF;">' + esc(d.title) + "</td></tr>" +
                '<tr><td style="font-family:' + FONT + ";font-size:12px;line-height:18px;color:" + C.soft + ';">' + companyLine(d) + "</td></tr>" +
                '<tr><td style="padding:12px 0 12px 0;">' +
                  table("<tr>" + dot(6, C.amber) + gap(4) + dot(6, C.amber) + gap(4) + dot(6, C.amber) + gap(10) + dot(6, "#13414A") + gap(4) + dot(6, "#13414A") + "</tr>") +
                "</td></tr>" +
                "<tr><td>" + contactRows(d, { chipBg: C.amber, chipFg: "#FFFFFF", text: "#FFFFFF", link: "#FFFFFF" }) + "</td></tr>" +
                (safeUrl(d.booking) ? "<tr><td>" + bookButton(d, C.amber, "#FFFFFF") + "</td></tr>" : "")
              ) +
            "</td>" +
          "</tr>" +
          (d.products || d.social
            ? '<tr><td colspan="2" style="padding:14px 0 0 0;border-top:1px solid #1C4852;">' +
                table(
                  "<tr>" +
                    '<td style="padding:10px 0 0 0;font-family:' + FONT + ";font-size:11px;line-height:16px;color:" + C.soft + ';">' +
                      (d.products ? '<span style="color:' + C.amber + ';font-weight:bold;letter-spacing:1.2px;font-size:10px;white-space:nowrap;">' + COPY.products.replace(/ /g, "&nbsp;") + "</span><br />" + productLinks("#FFFFFF", C.amber) : "&nbsp;") +
                    "</td>" +
                    '<td align="right" valign="bottom" style="padding:10px 0 0 12px;white-space:nowrap;">' + (d.social ? socialIcons(base, 24) : "") + "</td>" +
                  "</tr>",
                  "width:100%;"
                ) +
              "</td></tr>"
            : "")
        ) +
      "</td></tr>";
    return table(card + footnotes(d, C.muted, "#8FA8AA"), "width:auto;max-width:520px;font-family:" + FONT + ";");
  }

  /* ── Style 3: Reply ─────────────────────────────────── */
  function buildReply(d, base) {
    var bits = [];
    if (d.mobile) bits.push('<a href="' + esc(tel(d.mobile)) + '" style="color:' + C.ink + ';text-decoration:none;">' + esc(d.mobile) + "</a>");
    else if (d.phone) bits.push('<a href="' + esc(tel(d.phone)) + '" style="color:' + C.ink + ';text-decoration:none;">' + esc(d.phone) + "</a>");
    if (d.email) bits.push('<a href="mailto:' + esc(d.email) + '" style="color:' + C.ink + ';text-decoration:none;">' + esc(d.email) + "</a>");
    bits.push('<a href="' + SITE + '" style="color:' + C.tealDim + ';text-decoration:none;font-weight:bold;">' + SITE_LABEL + "</a>");
    var sep = '<span style="color:' + C.tealDim + ';">&nbsp;&nbsp;&#9679;&nbsp;&nbsp;</span>';

    return table(
      "<tr>" +
        '<td valign="middle" width="44" style="width:44px;padding:0 12px 0 0;">' +
          '<a href="' + SITE + '" style="text-decoration:none;"><img src="' + base + '/mail/teevexa-mark.png" width="44" height="44" alt="Teevexa" style="display:block;border:0;outline:none;width:44px;height:44px;" /></a>' +
        "</td>" +
        '<td valign="middle" style="border-left:2px solid ' + C.amber + ';padding:1px 0 1px 12px;">' +
          '<div style="font-family:' + FONT + ";font-size:13.5px;line-height:19px;color:" + C.ink + ';">' +
            '<b style="color:' + C.ink + ';">' + esc(d.name) + "</b>" +
            (d.pronouns ? '<span style="color:' + C.muted + ';font-size:11.5px;"> (' + esc(d.pronouns) + ")</span>" : "") +
            '<span style="color:' + C.muted + ';">&nbsp;&middot;&nbsp;' + esc(d.title) + "</span>" +
            '<span style="color:' + C.tealDim + ';font-weight:bold;">&nbsp;&middot;&nbsp;Teevexa Ltd</span>' +
          "</div>" +
          '<div style="font-family:' + FONT + ";font-size:12px;line-height:18px;color:" + C.ink + ';">' + bits.join(sep) + "</div>" +
        "</td>" +
      "</tr>",
      "font-family:" + FONT + ";"
    );
  }

  var BUILDERS = { signature: buildSignature, statement: buildStatement, reply: buildReply };

  /* ── State ───────────────────────────────────────────── */
  var form = document.getElementById("form");
  var sigEl = document.getElementById("sig");
  var style = "signature";
  var TEXT_FIELDS = ["name", "title", "pronouns", "team", "email", "mobile", "phone", "location", "booking"];
  var FLAGS = ["social", "products", "tagline", "disclaimer"];

  function read(useSamples) {
    var d = {};
    var empty = TEXT_FIELDS.every(function (k) { return !form.elements[k].value.trim(); });
    TEXT_FIELDS.forEach(function (k) {
      var el = form.elements[k];
      var v = el.value.trim();
      // A first-time visitor sees a full example; afterwards only what they typed,
      // except name/title/email, which keep a placeholder so the preview holds its shape.
      if (!v && useSamples && (empty || k === "name" || k === "title" || k === "email") && k !== "booking") v = el.placeholder;
      d[k] = v;
    });
    FLAGS.forEach(function (k) { d[k] = form.elements[k].checked; });
    return d;
  }

  function save() {
    var d = read(false);
    d.style = style;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) { /* private mode */ }
  }

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!d) return;
      TEXT_FIELDS.forEach(function (k) { if (typeof d[k] === "string") form.elements[k].value = d[k]; });
      FLAGS.forEach(function (k) { if (typeof d[k] === "boolean") form.elements[k].checked = d[k]; });
      if (BUILDERS[d.style]) style = d.style;
    } catch (e) { /* ignore corrupt storage */ }
  }

  function render() {
    // Preview loads images from this server so it works before and after deploy.
    sigEl.innerHTML = BUILDERS[style](read(true), location.origin);
    document.querySelectorAll(".style-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.style === style));
    });
  }

  function finalHtml() {
    return BUILDERS[style](read(false), PROD);
  }

  /* ── Toast ───────────────────────────────────────────── */
  var toast = document.getElementById("toast");
  var toastText = document.getElementById("toast-text");
  var toastTimer;
  function say(msg) {
    toastText.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  function missing() {
    var d = read(false);
    if (!d.name) return "name";
    if (!d.title) return "title";
    if (!d.email) return "email";
    return "";
  }
  function guard() {
    var m = missing();
    if (!m) return true;
    say("Add your " + (m === "title" ? "job title" : m) + " first");
    form.elements[m].focus();
    return false;
  }

  /* ── Copy as rich text ───────────────────────────────── */
  function copyRich(html) {
    var plain = (function () {
      var tmp = document.createElement("div");
      tmp.innerHTML = html;
      return tmp.innerText;
    })();
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      return navigator.clipboard
        .write([
          new ClipboardItem({
            "text/html": new Blob([html], { type: "text/html" }),
            "text/plain": new Blob([plain], { type: "text/plain" }),
          }),
        ])
        .catch(function () { return copyBySelection(html); });
    }
    return copyBySelection(html);
  }
  function copyBySelection(html) {
    // Fallback: select a rendered copy and use the legacy copy command.
    return new Promise(function (resolve, reject) {
      var holder = document.createElement("div");
      holder.setAttribute("contenteditable", "true");
      holder.style.cssText = "position:fixed;left:-9999px;top:0;background:#fff;";
      holder.innerHTML = html;
      document.body.appendChild(holder);
      var range = document.createRange();
      range.selectNodeContents(holder);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      sel.removeAllRanges();
      holder.remove();
      ok ? resolve() : reject(new Error("copy failed"));
    });
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyText(text); });
    }
    return legacyText(text);
  }
  function legacyText(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      ok ? resolve() : reject(new Error("copy failed"));
    });
  }

  document.getElementById("copy").addEventListener("click", function () {
    if (!guard()) return;
    copyRich(finalHtml()).then(
      function () { say("Signature copied. Paste it into your email settings."); },
      function () { say("Couldn't copy. Try Copy HTML instead."); }
    );
  });
  document.getElementById("copy-html").addEventListener("click", function () {
    if (!guard()) return;
    copyText(finalHtml()).then(
      function () { say("HTML code copied"); },
      function () { say("Couldn't copy. Your browser blocked it."); }
    );
  });
  document.getElementById("download").addEventListener("click", function () {
    if (!guard()) return;
    var doc =
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Teevexa signature</title></head><body style="margin:0;">' +
      finalHtml() + "</body></html>";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
    a.download = "Teevexa" + (style === "reply" ? " Reply" : style === "statement" ? " Statement" : "") + ".htm";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    say("Downloaded. See the Outlook (classic desktop) steps below.");
  });

  /* ── Wiring ──────────────────────────────────────────── */
  form.addEventListener("input", function () { render(); save(); });
  form.addEventListener("change", function () { render(); save(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  document.querySelectorAll(".style-btn").forEach(function (b) {
    b.addEventListener("click", function () { style = b.dataset.style; render(); save(); });
  });

  document.getElementById("reset").addEventListener("click", function () {
    TEXT_FIELDS.forEach(function (k) { form.elements[k].value = ""; });
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    render();
    say("Cleared");
  });

  var tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (o) {
        var on = o === tab;
        o.setAttribute("aria-selected", String(on));
        document.getElementById(o.getAttribute("aria-controls")).hidden = !on;
      });
    });
  });

  // Guess the email app from the device and open its steps first.
  var ua = navigator.userAgent;
  var first = /iPhone|iPad|Android/.test(ua) ? "tab-phone" : /Macintosh/.test(ua) && !/Chrome|Firefox|Edg/.test(ua) ? "tab-apple" : "";
  if (first) document.getElementById(first).click();

  load();
  render();
})();
