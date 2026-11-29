// Dermetrics — einheitlicher Termin-CTA «Termin buchen» / «Book appointment».
// Jeder Link mit data-cta="termin" öffnet dieses Fenster mit drei Wegen: Telefon, WhatsApp,
// Anfrageformular. Ohne JavaScript führt derselbe Link auf das Termin-Panel #termin der Startseite.
// Der Datenblock zwischen DATA-START und DATA-END wird von tools/build-cta.py aus data/praxis.json erzeugt.
(function () {
  "use strict";
  /* DATA-START */
  var D = {"de": {"label": "Termin buchen", "title": "Termin buchen", "intro": "Wählen Sie, wie Sie uns erreichen möchten.", "place": "Clinic Selnau, Brandschenkestrasse 45, 8002 Zürich", "hours": "Sprechstunde: Montag 10:00–18:00 Uhr", "phone_label": "Telefon", "wa_label": "WhatsApp", "od_label": "OneDoc", "od_text": "Online-Termin buchen", "fab_label": "Termin buchen: Kontaktwege", "fab_mail": "E-Mail", "fab_wa": "WhatsApp", "fab_od": "Online-Termin (OneDoc)", "form_label": "Anfrageformular", "form_text": "Anfrage senden", "form_href": "/#contact-form", "close": "Schliessen", "fallback": "/#termin"}, "en": {"label": "Book appointment", "title": "Book appointment", "intro": "Choose how you would like to reach us.", "place": "Clinic Selnau, Brandschenkestrasse 45, 8002 Zürich", "hours": "Consultations: Monday 10:00–18:00", "phone_label": "Phone", "wa_label": "WhatsApp", "od_label": "OneDoc", "od_text": "Book online", "fab_label": "Book an appointment: contact options", "fab_mail": "Email", "fab_wa": "WhatsApp", "fab_od": "Book online (OneDoc)", "form_label": "Enquiry form", "form_text": "Send enquiry", "form_href": "/en/index.html#contact-form", "close": "Close", "fallback": "/en/index.html#termin"}, "phone": "+41 43 234 55 55", "phone_href": "tel:+41432345555", "wa": "+41 43 234 55 55", "wa_href": "https://wa.me/41432345555", "od_href": "https://www.onedoc.ch/de/medizinische-praxis/zurich/ebgih/dermetrics-clinic-selnau", "mail": "clinicselnau@hin.ch"};
  /* DATA-END */

  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? D.en : D.de;

  // ---------- Styles (eigene, damit auch Seiten ohne css/style.css gleich aussehen) ----------
  var css =
    ".dm-termin{border:0;padding:0;border-radius:20px;max-width:440px;width:calc(100% - 32px);box-shadow:0 20px 60px rgba(36,28,46,.25);color:#241C2E;font-family:'Inter',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;}" +
    ".dm-termin::backdrop{background:rgba(36,28,46,.55);overflow:hidden;overscroll-behavior:contain;}" +
    ".dm-termin:modal{overscroll-behavior:contain;}" +
    ".dm-termin-in{padding:28px 26px 24px;position:relative;}" +
    ".dm-termin h2{font-size:22px;font-weight:400;margin:0 0 6px;line-height:1.3;}" +
    ".dm-termin p{font-size:14px;line-height:1.55;color:#756B82;margin:0 0 4px;}" +
    ".dm-termin-ways{display:grid;gap:10px;margin:18px 0 0;}" +
    ".dm-termin-way{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:52px;padding:12px 16px;border:1px solid #E4DEE8;border-radius:14px;text-decoration:none;color:#241C2E;background:#fff;}" +
    ".dm-termin-way:hover,.dm-termin-way:focus-visible{border-color:#4B2C86;outline:none;}" +
    ".dm-termin-way span{font-size:13px;color:#756B82;}" +
    ".dm-termin-way strong{font-size:14.5px;font-weight:500;color:#300C61;}" +
    ".dm-termin-close{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-size:22px;line-height:1;color:#756B82;}" +
    ".dm-termin-close:focus-visible{outline:2px solid #4B2C86;}" +
    ".wa-btn.cta-termin{border-color:#300C61;background:#300C61;color:#fff;}" +
    ".wa-btn.cta-termin:hover{background:#4B2C86;border-color:#4B2C86;}" +
    ".cta-sticky{position:fixed;right:16px;bottom:16px;z-index:40;display:none;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;background:#300C61;color:#fff;font:500 14.5px/1 'Inter',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;text-decoration:none;box-shadow:0 8px 24px rgba(36,28,46,.22);}" +
    ".cta-sticky:focus-visible{outline:2px solid #4B2C86;outline-offset:3px;}" +
    "@media (max-width:860px){.cta-sticky{display:inline-flex;}}" +
    "html.dm-no-topnav .cta-sticky{display:inline-flex;}" +
    ".dm-fab{position:fixed;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:41;display:flex;flex-direction:column;gap:10px;margin:0;padding:0;}" +
    "@media (max-width:860px){.dm-fab{bottom:calc(76px + env(safe-area-inset-bottom,0px));gap:8px;}}" +
    "html.dm-no-topnav .dm-fab{bottom:calc(76px + env(safe-area-inset-bottom,0px));}" +
    ".dm-fab-btn{position:relative;display:grid;place-items:center;width:48px;height:48px;border-radius:999px;background:#fff;color:#300C61;border:1px solid #E4DEE8;box-shadow:0 6px 20px rgba(36,28,46,.18);text-decoration:none;transition:background-color .15s,color .15s,transform .15s;}" +
    ".dm-fab-btn svg{width:22px;height:22px;display:block;}" +
    ".dm-fab-btn:hover,.dm-fab-btn:focus-visible{background:#300C61;color:#fff;border-color:#300C61;transform:translateX(-2px);outline:none;}" +
    ".dm-fab-btn:focus-visible{box-shadow:0 0 0 3px #fff,0 0 0 5px #4B2C86;}" +
    ".dm-fab-tip{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);white-space:nowrap;background:#241C2E;color:#fff;font:500 13px/1 'Inter',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;padding:9px 12px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .15s;}" +
    ".dm-fab-btn:hover .dm-fab-tip,.dm-fab-btn:focus-visible .dm-fab-tip{opacity:1;}" +
    "@media (hover:none){.dm-fab-tip{display:none;}}" +
    "@media (max-width:860px){.dm-fab-btn{width:44px;height:44px;}.dm-fab-btn svg{width:20px;height:20px;}}" +
    "@media (prefers-reduced-motion:reduce){.dm-fab-btn,.dm-fab-tip{transition:none;}.dm-fab-btn:hover,.dm-fab-btn:focus-visible{transform:none;}}" +
    "@media print{.dm-fab{display:none!important;}}" +
    "@media print{.cta-sticky,.dm-termin{display:none!important;}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }
  function way(href, label, value, ext, ev) {
    var a = el("a", { "class": "dm-termin-way", href: href });
    if (ev) a.setAttribute("data-umami-event", ev); // Klick-Ziel für Umami (Reichweitenmessung)
    if (ext) { a.target = "_blank"; a.rel = "noopener"; }
    a.appendChild(el("span", {}, label));
    a.appendChild(el("strong", {}, value));
    return a;
  }


  // ---------- Schwebende Kontaktleiste unten rechts (alle Seiten): E-Mail, WhatsApp, OneDoc ----------
  // Icons: Briefumschlag und Kalender eigene Zeichnung; WhatsApp-Logo aus simple-icons (CC0-1.0).
  var NS = "http://www.w3.org/2000/svg";
  function icon(paths, filled) {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    if (filled) { svg.setAttribute("fill", "currentColor"); }
    else { svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "1.7");
           svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round"); }
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); svg.appendChild(p); });
    return svg;
  }
  var ICON_MAIL = ["M3.5 6.5h17v11h-17z", "M3.5 7l8.5 6.5L20.5 7"];
  var ICON_CAL = ["M4 6.5h16v13H4z", "M4 10.5h16", "M8.5 4v4", "M15.5 4v4", "M9 15l2 2 4-4"];
  var ICON_WA = ["M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"];
  function fabBtn(href, tip, paths, filled, ev, ext) {
    var a = el("a", { "class": "dm-fab-btn", href: href, "aria-label": tip, "data-umami-event": ev, "data-umami-event-quelle": "kontaktleiste" });
    if (ext) { a.target = "_blank"; a.rel = "noopener"; }
    a.appendChild(icon(paths, filled));
    a.appendChild(el("span", { "class": "dm-fab-tip", "aria-hidden": "true" }, tip));
    return a;
  }
  if (!document.querySelector(".dm-fab")) {
    var fab = el("nav", { "class": "dm-fab", "aria-label": T.fab_label });
    fab.appendChild(fabBtn("mailto:" + D.mail, T.fab_mail + ": " + D.mail, ICON_MAIL, false, "E-Mail-Klick", false));
    fab.appendChild(fabBtn(D.wa_href, T.fab_wa + ": " + D.wa, ICON_WA, true, "WhatsApp-Klick", true));
    if (D.od_href) fab.appendChild(fabBtn(D.od_href, T.fab_od, ICON_CAL, false, "OneDoc-Klick", true));
    document.body.appendChild(fab);
  }

  // ---------- Fenster ----------
  var dlg = el("dialog", { "class": "dm-termin", id: "termin-dialog", "aria-labelledby": "dm-termin-h", closedby: "any" });
  if (typeof dlg.showModal !== "function") return; // alter Browser: Links führen auf #termin
  var inner = el("div", { "class": "dm-termin-in" });
  var close = el("button", { type: "button", "class": "dm-termin-close", "aria-label": T.close, commandfor: "termin-dialog", command: "close" }, "×");
  inner.appendChild(close);
  inner.appendChild(el("h2", { id: "dm-termin-h" }, T.title));
  inner.appendChild(el("p", {}, T.intro));
  inner.appendChild(el("p", {}, T.place + " · " + T.hours));
  var ways = el("div", { "class": "dm-termin-ways" });
  ways.appendChild(way(D.phone_href, T.phone_label, D.phone, false, "Telefon-Klick"));
  ways.appendChild(way(D.wa_href, T.wa_label, D.wa, true, "WhatsApp-Klick"));
  if (D.od_href) ways.appendChild(way(D.od_href, T.od_label, T.od_text, true, "OneDoc-Klick")); // Online-Termin (OneDoc)
  var form = way(T.form_href, T.form_label, T.form_text);
  ways.appendChild(form);
  inner.appendChild(ways);
  dlg.appendChild(inner);
  document.body.appendChild(dlg);

  // Schliessen-Knopf: deklarativ (command="close"); ohne Invoker Commands per Skript
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    close.addEventListener("click", function () { dlg.close(); });
  }
  // Klick neben das Fenster: deklarativ (closedby="any"); ohne closedby (z. B. Safari) per Zeigerposition
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    var outside = function (e) {
      var r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    var pressedOutside = false;
    dlg.addEventListener("pointerdown", function (e) { pressedOutside = outside(e); });
    dlg.addEventListener("pointerup", function (e) { if (pressedOutside && outside(e)) dlg.close(); });
  }
  form.addEventListener("click", function () { dlg.close(); });

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('[data-cta="termin"]') : null;
    if (!a) return;
    e.preventDefault();
    dlg.showModal();
  });

  // ---------- Sticky-Button: Mobile immer, Desktop nur auf Seiten ohne Kopfnavigation ----------
  if (!document.querySelector(".topnav")) document.documentElement.classList.add("dm-no-topnav");
  var sticky = el("a", { "class": "cta-termin cta-sticky", href: T.fallback, "data-cta": "termin" }, T.label);
  document.body.appendChild(sticky);
})();
