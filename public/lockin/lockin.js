"use strict";
const $ = (s, p = document) => p.querySelector(s),
  all = (s, p = document) => [...p.querySelectorAll(s)];
const menu = $("#hamburger"),
  nav = $("#links"),
  langs = $(".languages"),
  dlg = $("dialog"),
  viewer = $(".viewer");
function menuState(open) {
  menu.setAttribute("aria-expanded", open);
  nav.classList.toggle("open", open);
}
menu.onclick = () => menuState(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!langs.contains(e.target)) langs.open = false;
  if (!menu.contains(e.target)) menuState(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    langs.open = false;
    menuState(false);
  }
});
all(".lang").forEach(
  (a) =>
    (a.onclick = () => {
      a.hash = location.hash;
    })
);
const labels = JSON.parse($("#screen-map").textContent);
const keys = all(".tabs [data-layout]").map((el) => el.dataset.layout);
const zoomLabel = $("[data-zoom]")?.getAttribute("aria-label").split(" · ")[0];
function preview(src) {
  return src.replace(/\/(week|month|next|student|agenda|focus)\.webp$/, "/$1-preview.webp");
}
function setShot(el, k) {
  el.dataset.zoom = k;
  const [src, alt] = labels[k],
    image = $("img", el);
  image.src = preview(src);
  image.alt = alt;
  el.setAttribute("aria-label", zoomLabel + " · " + alt);
}
let current = 0;
function cycle(index) {
  current = (index + keys.length) % keys.length;
  const key = keys[current];
  setShot($(".phones .center"), key);
  $(".scene-art").src = "/lockin/assets/looks/" + key + "-scene.webp";
  $(".carousel strong").textContent = labels[key][1];
  all("[data-at]").forEach((el, n) => el.setAttribute("aria-pressed", current === n));
  select($('[data-layout="' + key + '"]'));
}
function swipe(el, move) {
  if (!el) return;
  let start;
  el.addEventListener("touchstart", (e) => (start = e.touches.length === 1 ? e.touches[0] : null), {
    passive: true
  });
  el.addEventListener(
    "touchend",
    (e) => {
      if (!start || (dlg.open && viewer.classList.contains("large"))) return;
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1);
      start = null;
    },
    { passive: true }
  );
}
if (keys.length) {
  all("[data-slide]").forEach(
    (el) => (el.onclick = () => cycle(current + Number(el.dataset.slide)))
  );
  all("[data-at]").forEach((el) => (el.onclick = () => cycle(Number(el.dataset.at))));
  swipe($(".phones"), (d) => cycle(current + d));
  $(".show").onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      if (["ArrowUp", "ArrowDown"].includes(e.key) && !e.target.matches("[data-at]")) return;
      e.preventDefault();
      cycle(current + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1));
      if (e.target.matches("[data-at]")) $('[data-at="' + current + '"]').focus();
    }
  };
}
function select(el) {
  const tab = el.parentElement;
  all("button", tab).forEach((b) => b.setAttribute("aria-pressed", b === el));
  const { topic, layout, filter, collection } = el.dataset;
  if (topic) all("[data-chapter]").forEach((c) => (c.hidden = c.dataset.chapter !== topic));
  if (layout) all("[data-mode]").forEach((c) => (c.hidden = c.dataset.mode !== layout));
  if (filter || collection)
    all("[data-group]").forEach(
      (c) => (c.hidden = collection !== "0" && c.dataset.group !== (filter || collection))
    );
}
all(".tabs button").forEach((el) => {
  el.onclick = () => (el.dataset.layout ? cycle(keys.indexOf(el.dataset.layout)) : select(el));
});
function openTopic(topic) {
  select($('[data-topic="' + topic + '"]'));
  const chapter = $('[data-chapter="' + topic + '"]');
  const first = $("details", chapter);
  first.open = true;
  setShot($(".stage .shot", chapter), first.dataset.img);
}
if (keys.length) {
  const syncTopic = () => {
    if (location.hash === "#start") openTopic("start");
    if (location.hash === "#features") openTopic("updates");
  };
  syncTopic();
  window.addEventListener("hashchange", syncTopic);
  all("[data-start]").forEach((link) => {
    link.onclick = () => openTopic(link.dataset.start);
  });
}
all(".chapter").forEach((c) => {
  const steps = all(".steps details", c);
  steps.forEach((s) =>
    s.addEventListener("toggle", () => {
      if (!s.open) return;
      if (!matchMedia("(max-width:760px)").matches)
        steps.forEach((item) => {
          if (item !== s) item.open = false;
        });
      setShot($(".stage .shot", c), s.dataset.img);
    })
  );
});
let playlist = [],
  pos = 0;
// Keep at most one speculative download. A click promotes the same request.
let pending;
function original(src, priority) {
  if (pending?.getAttribute("src") !== src) {
    const image = new Image();
    image.fetchPriority = priority;
    // Let the browser select the full-size encoding before starting a request.
    // The WebP is also the fallback if the AVIF fails to transfer or decode.
    if (src.endsWith("/week.webp")) {
      const picture = document.createElement("picture");
      const source = document.createElement("source");
      source.type = "image/avif";
      source.srcset = src.replace(/\.webp$/, ".avif");
      picture.append(source, image);
    }
    image.onerror = () => {
      if (image.currentSrc.endsWith(".avif")) {
        image.parentNode.querySelector("source").remove();
      } else if (pending === image) pending = undefined;
    };
    image.src = src;
    pending = image;
  } else if (priority === "high") {
    pending.fetchPriority = priority;
  }
  return pending;
}
function canWarm() {
  const net = navigator.connection;
  return (
    !document.hidden &&
    !dlg.open &&
    !net?.saveData &&
    !matchMedia("(prefers-reduced-data: reduce)").matches &&
    !["slow-2g", "2g", "3g"].includes(net?.effectiveType)
  );
}
// Native lazy loading can fetch this decorative strip several screens early.
const strip = $(".artline");
if (strip) {
  const reveal = () => {
    for (const tile of all("img[data-src]", strip)) {
      tile.src = tile.dataset.src;
      tile.removeAttribute("data-src");
    }
  };
  if ("IntersectionObserver" in window) {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        reveal();
      },
      { rootMargin: "450px 0px" }
    );
    near.observe(strip);
  } else reveal();
}
const featured = $(".phones .center, .tiles [data-zoom=week]");
if (featured && "IntersectionObserver" in window) {
  // The visible preview is the only dependency. Fonts and unrelated assets
  // can still be loading when the visitor opens the viewer.
  const lead = $("img", featured);
  const observe = () => {
    if (!lead.naturalWidth || pending) return;
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.25) return;
        visible.disconnect();
        if (canWarm() && !pending) original(labels[featured.dataset.zoom][0], "low");
      },
      { threshold: 0.25 }
    );
    visible.observe(featured);
  };
  if (lead.complete) observe();
  else lead.addEventListener("load", observe, { once: true });
}
function hint(event) {
  const shot = event.target.closest(".shot");
  if (!shot || !canWarm() || (pending && !pending.complete)) return;
  const src = labels[shot.dataset.zoom][0];
  if (preview(src) !== src) original(src, "low");
}
document.addEventListener("focusin", hint);
// Do not download originals for a finger scrolling through the gallery.
all(".shot").forEach((shot) => {
  let timer;
  shot.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") timer = setTimeout(() => hint(event), 200);
  });
  shot.addEventListener("pointerleave", () => clearTimeout(timer));
});
function view(n) {
  pos = (n + playlist.length) % playlist.length;
  const [src, alt] = labels[playlist[pos]];
  viewer.classList.remove("large");
  viewer.scrollTop = 0;
  const im = $("img", viewer);
  const small = preview(src);
  if (small === src) {
    im.src = src;
  } else {
    const full = original(src, "high");
    if (full.naturalWidth && full.complete) {
      im.src = full.currentSrc;
    } else {
      im.src = small;
      full.onload = () => {
        if (dlg.open && labels[playlist[pos]][0] === src) im.src = full.currentSrc;
      };
    }
  }
  im.alt = alt;
  $("figcaption", viewer).textContent = alt + "  ·  " + (pos + 1) + " / " + playlist.length;
}
all(".shot").forEach(
  (btn) =>
    (btn.onclick = () => {
      const group = btn.closest("[data-set]"),
        chapter = btn.closest(".chapter");
      playlist = chapter
        ? [...new Set(all("[data-img]", chapter).map((s) => s.dataset.img))]
        : btn.closest(".phones")
          ? keys
          : all(".shot", group).map((b) => b.dataset.zoom);
      view(playlist.indexOf(btn.dataset.zoom));
      dlg.showModal();
    })
);
$("figcaption", viewer).setAttribute("aria-live", "polite");
$("figcaption", viewer).setAttribute("aria-atomic", "true");
$(".close", dlg).onclick = () => dlg.close();
$(".prev", dlg).onclick = () => view(pos - 1);
$(".next", dlg).onclick = () => view(pos + 1);
$("img", viewer).onclick = () => viewer.classList.toggle("large");
viewer.onclick = (e) => {
  if (e.target === viewer) dlg.close();
};
dlg.onkeydown = (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    view(pos + (e.key === "ArrowLeft" ? -1 : 1));
  }
};
swipe(viewer, (d) => view(pos + d));
