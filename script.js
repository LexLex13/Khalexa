/* ==========================================================
   SCRIPT — Phase 1 public website
   Edit the SETTINGS block below to change your brand and
   contact details. Later, the Admin Dashboard will control these.
   ========================================================== */

const SETTINGS = {
  brandName: "Khalexa",          // temporary name, change anytime
  contactEmail: "",              // e.g. "hello@yourdomain.com"
  contactPhone: ""               // e.g. "+63 900 000 0000"
};

/* ---------- Brand name everywhere ---------- */
document.querySelectorAll("[data-brand]").forEach(function (el) {
  el.textContent = SETTINGS.brandName;
});
document.title = SETTINGS.brandName + " | Digital Invitations";

/* ---------- Contact details ---------- */
(function () {
  var box = document.getElementById("contact-details");
  var parts = [];
  if (SETTINGS.contactEmail) {
    parts.push('<a href="mailto:' + SETTINGS.contactEmail + '">' + SETTINGS.contactEmail + "</a>");
  }
  if (SETTINGS.contactPhone) {
    parts.push("<span>" + SETTINGS.contactPhone + "</span>");
  }
  box.innerHTML = parts.length ? parts.join("<br>") : "Contact details coming soon.";
})();

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ==========================================================
   TEMPORARY ARTWORK
   These are simple illustrations drawn by code, used until you
   add real photos. A real photo in the /images folder (for
   example images/wedding.jpg) automatically covers the artwork.
   ========================================================== */
(function () {
  var GOLD = "#B8975A", GREEN = "#8FA17F", ROSE = "#D9A5A0", CREAM = "#F7EFE6";

  function svg(bg, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="400" height="500" fill="' + bg + '"/>' + inner + "</svg>";
  }
  function sparkle(x, y, s, c) {
    c = c || GOLD;
    return '<path d="M' + x + " " + (y - s) + "Q" + x + " " + y + " " + (x + s) + " " + y +
      "Q" + x + " " + y + " " + x + " " + (y + s) + "Q" + x + " " + y + " " + (x - s) + " " + y +
      "Q" + x + " " + y + " " + x + " " + (y - s) + 'Z" fill="' + c + '"/>';
  }
  function leaf(x, y, rot, c) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="26" fill="' + c +
      '" transform="rotate(' + rot + " " + x + " " + y + ')"/>';
  }
  function flower(x, y, r, petal) {
    var out = "";
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      out += '<circle cx="' + (x + Math.cos(a) * r) + '" cy="' + (y + Math.sin(a) * r) +
        '" r="' + (r * 0.75) + '" fill="' + petal + '"/>';
    }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.55) + '" fill="' + GOLD + '"/>';
  }
  function ring(cx, cy, r, w) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + GOLD +
      '" stroke-width="' + (w || 6) + '"/>';
  }
  function heart(x, y, s, c) {
    return '<path d="M0 30C-40 0 -30 -35 0 -15C30 -35 40 0 0 30Z" fill="' + c +
      '" transform="translate(' + x + " " + y + ") scale(" + s + ')"/>';
  }
  function circle(x, y, r, c) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  }
  function florals() {
    return leaf(60, 470, -40, GREEN) + leaf(95, 455, -15, GREEN) + leaf(340, 470, 40, GREEN) +
      leaf(305, 455, 15, GREEN) + leaf(130, 480, -60, GREEN) + leaf(270, 480, 60, GREEN) +
      flower(80, 455, 14, ROSE) + flower(120, 470, 12, "#F0D4CE") + flower(320, 455, 14, ROSE) +
      flower(282, 470, 12, "#F0D4CE") + flower(200, 490, 16, ROSE);
  }

  var ART = {
    wedding: function (bg) {
      return svg(bg || "#EAD2CB",
        '<path d="M70 500V235A130 130 0 0 1 330 235V500Z" fill="' + CREAM + '" stroke="' + GOLD + '" stroke-width="3"/>' +
        ring(172, 250, 40) + ring(228, 250, 40) +
        sparkle(200, 150, 18) + sparkle(110, 120, 10) + sparkle(300, 110, 12) + florals());
    },
    hero: function () { return ART.wedding("#E4C9BD"); },

    debut: function () {
      return svg("#C9A0A8",
        circle(200, 250, 120, "#D9B6BC") +
        '<path d="M120 270L145 190L180 245L200 170L220 245L255 190L280 270Z" fill="' + GOLD + '"/>' +
        '<rect x="120" y="268" width="160" height="30" fill="#A07F3C"/>' +
        circle(200, 283, 7, "#F7EFE6") + circle(160, 283, 5, "#F7EFE6") + circle(240, 283, 5, "#F7EFE6") +
        circle(145, 188, 6, "#F7EFE6") + circle(200, 168, 6, "#F7EFE6") + circle(255, 188, 6, "#F7EFE6") +
        sparkle(90, 140, 14) + sparkle(310, 120, 18) + sparkle(320, 360, 12) + sparkle(80, 380, 10));
    },

    birthday: function () {
      var strings = '<path d="M140 255Q170 340 200 430M210 215Q205 320 200 430M270 270Q235 350 200 430" stroke="#6E6252" stroke-width="2" fill="none"/>';
      return svg("#F2DFA9",
        strings +
        '<ellipse cx="140" cy="200" rx="46" ry="56" fill="#D9788A"/>' +
        '<ellipse cx="210" cy="160" rx="46" ry="56" fill="' + GREEN + '"/>' +
        '<ellipse cx="270" cy="215" rx="46" ry="56" fill="' + GOLD + '"/>' +
        circle(125, 180, 8, "rgba(255,255,255,0.45)") + circle(195, 140, 8, "rgba(255,255,255,0.45)") + circle(255, 195, 8, "rgba(255,255,255,0.45)") +
        circle(70, 90, 6, ROSE) + circle(330, 120, 7, GREEN) + circle(90, 400, 7, GOLD) + circle(320, 390, 6, ROSE) +
        sparkle(60, 260, 12) + sparkle(345, 300, 14));
    },

    baptism: function () {
      var drop = function (x, y, s) {
        return '<path d="M0 -20C12 -2 18 8 18 16A18 18 0 0 1 -18 16C-18 8 -12 -2 0 -20Z" fill="#FFFFFF" opacity="0.9" transform="translate(' + x + " " + y + ") scale(" + s + ')"/>';
      };
      return svg("#CFDDE3",
        circle(200, 235, 135, "#E7EFF2") +
        '<rect x="188" y="145" width="24" height="170" fill="#FFFFFF"/>' +
        '<rect x="138" y="198" width="124" height="24" fill="#FFFFFF"/>' +
        drop(110, 380, 1.4) + drop(200, 410, 1.8) + drop(290, 380, 1.4) +
        sparkle(90, 120, 14) + sparkle(315, 100, 16) + sparkle(330, 300, 10));
    },

    anniversary: function () {
      return svg("#7A3B45",
        ring(200, 250, 150, 2) + ring(200, 250, 120, 2) +
        heart(165, 250, 3.2, GOLD) + heart(237, 270, 3.2, "#E7C3BC") +
        sparkle(90, 120, 14) + sparkle(315, 110, 18) + sparkle(110, 400, 12) + sparkle(310, 410, 10));
    },

    engagement: function () {
      return svg("#BCC8B0",
        leaf(70, 440, -30, "#8FA17F") + leaf(110, 470, -60, "#8FA17F") + leaf(330, 440, 30, "#8FA17F") + leaf(290, 470, 60, "#8FA17F") +
        ring(200, 320, 78, 12) +
        '<polygon points="200,160 232,200 200,250 168,200" fill="' + CREAM + '" stroke="' + GOLD + '" stroke-width="4"/>' +
        '<path d="M168 200H232M200 160L185 200L200 250L215 200Z" stroke="' + GOLD + '" stroke-width="2" fill="none"/>' +
        sparkle(120, 130, 16) + sparkle(290, 120, 12) + sparkle(310, 230, 10));
    },

    babyshower: function () {
      return svg("#F2DCCB",
        circle(190, 220, 85, CREAM) + circle(225, 205, 75, "#F2DCCB") +
        sparkle(280, 150, 18) + sparkle(110, 140, 12) + sparkle(300, 280, 10) + sparkle(90, 300, 14) +
        circle(130, 410, 42, "#FFFFFF") + circle(190, 385, 58, "#FFFFFF") + circle(255, 410, 46, "#FFFFFF") +
        '<rect x="100" y="410" width="190" height="42" fill="#FFFFFF"/>');
    },

    corporate: function () {
      var windows = "", i, j;
      var blds = [[70, 300, 60, 200], [140, 230, 70, 270], [220, 280, 50, 220], [280, 190, 60, 310]];
      var body = "";
      blds.forEach(function (b, n) {
        body += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" fill="' + (n % 2 ? "#4F4639" : "#B7AC98") + '"/>';
        for (i = b[1] + 20; i < 480; i += 30) {
          for (j = b[0] + 12; j < b[0] + b[2] - 12; j += 20) {
            windows += '<rect x="' + j + '" y="' + i + '" width="8" height="12" fill="' + GOLD + '" opacity="0.8"/>';
          }
        }
      });
      return svg("#8E8576", circle(300, 110, 40, "#C9BFA9") + body + windows +
        '<rect x="0" y="480" width="400" height="20" fill="#3B2F29"/>');
    },

    other: function () {
      var dots = [[70, 90, 8, ROSE], [330, 80, 10, GREEN], [120, 400, 9, "#D9788A"], [300, 420, 8, GOLD],
        [60, 250, 7, GREEN], [345, 260, 9, ROSE], [210, 90, 6, GOLD], [200, 430, 7, GREEN], [150, 160, 5, "#D9788A"], [260, 340, 6, ROSE]];
      var out = "";
      dots.forEach(function (d) { out += circle(d[0], d[1], d[2], d[3]); });
      return svg("#E8D7B5", out + sparkle(200, 250, 70) + sparkle(110, 320, 20) + sparkle(300, 170, 24) + sparkle(100, 130, 14));
    }
  };

  document.querySelectorAll("[data-art]").forEach(function (el) {
    var make = ART[el.getAttribute("data-art")];
    if (!make) return;
    var uri = "data:image/svg+xml," + encodeURIComponent(make());
    el.style.setProperty("--art", 'url("' + uri + '")');
  });
})();

/* ---------- Mobile menu ---------- */
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

/* ---------- Subtle reveal for the five steps ---------- */
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return;   // items stay visible

  document.documentElement.classList.add("js");

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function (item) { observer.observe(item); });
})();
