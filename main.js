/* ART demo — small, no dependencies. */
(function () {
  "use strict";
  var WA = "918179979185";

  /* header state + drawer */
  var body = document.body;
  var burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      body.style.overflow = open ? "hidden" : "";
    });
  }
  document.querySelectorAll(".drawer a").forEach(function (a) {
    a.addEventListener("click", function () {
      body.classList.remove("nav-open");
      if (burger) burger.setAttribute("aria-expanded", "false");
      body.style.overflow = "";
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && body.classList.contains("nav-open")) {
      body.classList.remove("nav-open");
      if (burger) burger.setAttribute("aria-expanded", "false");
      body.style.overflow = "";
    }
  });

  /* reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* menu tabs */
  var tabs = document.querySelectorAll(".menu-tabs button");
  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabs.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
      btn.setAttribute("aria-selected", "true");
      document.querySelectorAll(".menu-panel").forEach(function (p) {
        p.classList.toggle("is-active", p.id === btn.getAttribute("data-panel"));
      });
    });
  });

  /* forms -> WhatsApp draft */
  document.querySelectorAll("form[data-wa]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var kind = form.getAttribute("data-wa");
      var lines = ["Hello ART, I'd like to " + kind + "."];
      form.querySelectorAll("input,select,textarea").forEach(function (f) {
        if (!f.name || !f.value) return;
        var label = f.getAttribute("data-label") || f.name;
        lines.push(label + ": " + f.value);
      });
      var status = form.querySelector(".form-status");
      if (status) status.textContent = "Opening WhatsApp with your details…";
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  });

  /* mobile: a Continue control at the end of each screen */
  if (window.matchMedia("(max-width:759px)").matches) {
    var secs = Array.prototype.slice.call(document.querySelectorAll("main > section"));
    secs.forEach(function (sec, i) {
      if (i === secs.length - 1) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "next-screen";
      b.innerHTML = "Continue <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><path d=\"M5 12h13M13 6l6 6-6 6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
      b.addEventListener("click", function () { secs[i + 1].scrollIntoView({ behavior: "smooth", block: "start" }); });
      sec.appendChild(b);
    });
  }

  /* year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
