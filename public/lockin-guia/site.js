const $ = (s, base = document) => base.querySelector(s);
const $$ = (s, base = document) => [...base.querySelectorAll(s)];
const icon = (name) => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
function menu(open) {
  $(".menu").setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
}
document.addEventListener("click", (e) =>
  menu(!!e.target.closest(".menu") && !$("#nav").classList.contains("open"))
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
function pager(element, labels, change) {
  element.innerHTML =
    '<button class="prev" aria-label="Vista anterior">' +
    icon("chev") +
    "</button>" +
    labels.map((l) => '<button class="dot" aria-label="' + l + '"></button>').join("") +
    '<button class="next" aria-label="Vista siguiente">' +
    icon("chev") +
    "</button>";
  let pos = 0;
  const go = (n) => {
    pos = (n + labels.length) % labels.length;
    $$(".dot", element).forEach((b, i) => b.setAttribute("aria-pressed", pos === i));
    change(pos);
  };
  $$(".dot", element).forEach((b, i) => (b.onclick = () => go(i)));
  $(".prev", element).onclick = () => go(pos - 1);
  $(".next", element).onclick = () => go(pos + 1);
  return go;
}
function swipe(element, nav) {
  let x, y;
  element.addEventListener(
    "touchstart",
    (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    { passive: true }
  );
  element.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - x,
        dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
        $(dx > 0 ? ".prev" : ".next", nav).click();
    },
    { passive: true }
  );
}
const events = [
  ["Algoritmos", "10:00", "#5699ff"],
  ["Diseño de interfaces", "13:30", "#b497ff"],
  ["Entrenamiento", "18:00", "#4bdfb4"]
];
const habits = ["Leer 20 minutos", "Beber agua", "Salir a correr", "Repasar vocabulario"];
const initial = [true, true, false, false];
let checked = [...initial],
  discreet = false,
  seconds = 1500,
  running = false,
  end = 0,
  interval;
const task = (name, done) =>
  '<div class="task ' +
  (done ? "done" : "") +
  '">' +
  (done ? icon("done") : "<i></i>") +
  name +
  "</div>";
const widget = (symbol, title, meta, body) =>
  '<div class="widget"><div class="wt">' +
  icon(symbol) +
  title +
  "<small>" +
  meta +
  "</small></div>" +
  body +
  "</div>";
const agenda = (hidden) =>
  widget(
    "cal",
    "Hoy",
    "3 eventos",
    events
      .map(
        ([title, hour, color]) =>
          '<div class="event"><b style="--c:' +
          color +
          '"></b>' +
          (hidden ? "Ocupado" : title) +
          "<time>" +
          hour +
          "</time></div>"
      )
      .join("")
  );
function paint(el, n, interactive = false) {
  const list = interactive ? checked : initial;
  const count = list.filter(Boolean).length;
  const left = interactive ? seconds : 1500;
  const time = [Math.floor(left / 60), left % 60].map((x) => String(x).padStart(2, "0")).join(":");
  el.innerHTML = [
    agenda(interactive && discreet) +
      widget(
        "done",
        "Tareas",
        "1 de 2",
        task("Enviar el informe", true) + task("Repasar apuntes", false)
      ),
    widget("done", "Hábitos", count + " de 4", habits.map((h, i) => task(h, list[i])).join("")) +
      widget("cal", "Próximo evento", "10:00", interactive && discreet ? "Ocupado" : "Algoritmos"),
    widget(
      "time",
      "Enfoque",
      "25 min",
      '<div class="ring">' +
        time +
        '</div><div class="center">' +
        (!left
          ? "Sesión terminada"
          : interactive && running
            ? "En curso"
            : left === 1500
              ? "Listo para empezar"
              : "En pausa") +
        "</div>"
    )
  ][n];
}
let current = 0;
const heroView = pager($("#pager"), ["Agenda", "Hábitos", "Enfoque"], (i) => {
  current = i;
  paint($("#device .widgets"), i);
});
heroView(0);
swipe($("#device"), $("#pager"));
const demo = $("#demo"),
  copy = $("#device").cloneNode(true);
copy.removeAttribute("id");
$("#mock").append(copy);
$(".widgets", copy).removeAttribute("aria-live");
let mode = 0;
const refresh = () => paint($(".widgets", copy), mode, true);
function stop() {
  running = false;
  clearInterval(interval);
}
function reset() {
  stop();
  seconds = 1500;
  refresh();
}
function controls(n) {
  mode = n;
  $$("#modes button").forEach((b, i) => b.setAttribute("aria-pressed", n === i));
  const panel = $("#controls");
  if (n === 0) {
    panel.innerHTML =
      '<p>Comprueba qué vería otra persona al mirar tu pantalla.</p><label><input type="checkbox"> Mostrar solo horas ocupadas</label>';
    const input = $("input", panel);
    input.checked = discreet;
    input.onchange = () => {
      discreet = input.checked;
      refresh();
    };
  } else if (n === 1) {
    panel.innerHTML = habits
      .map(
        (name, i) =>
          '<label><input type="checkbox" ' + (checked[i] ? "checked" : "") + ">" + name + "</label>"
      )
      .join("");
    $$("input", panel).forEach(
      (b, i) =>
        (b.onchange = () => {
          checked[i] = b.checked;
          refresh();
        })
    );
  } else {
    panel.innerHTML =
      '<p>Prueba una sesión de 25 minutos. El temporizador se detiene al cerrar la demo.</p><button class="btn primary" style="display:inline-flex"></button><button class="btn" style="display:inline-flex">Reiniciar</button>';
    const [toggle, restart] = $$("button", panel);
    function update() {
      toggle.textContent = running
        ? "Pausar"
        : seconds === 1500 || !seconds
          ? "Iniciar"
          : "Reanudar";
      refresh();
    }
    toggle.onclick = () => {
      if (running) {
        stop();
      } else {
        if (!seconds) seconds = 1500;
        end = Date.now() + seconds * 1000;
        running = true;
        interval = setInterval(() => {
          const t = Math.max(0, Math.ceil((end - Date.now()) / 1000));
          if (seconds === t) return;
          seconds = t;
          if (!t) stop();
          if (mode === 2) update();
        }, 250);
      }
      update();
    };
    restart.onclick = () => {
      reset();
      update();
    };
    update();
  }
  refresh();
}
$$("#modes button").forEach((b, i) => (b.onclick = () => controls(i)));
$("#preview").onclick = () => {
  controls(current);
  demo.showModal();
  demo.scrollTop = 0;
};
demo.onclose = () => {
  reset();
  checked = [...initial];
  discreet = false;
};
$$("dialog").forEach((d) => {
  $(".close", d).onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d) d.close();
  };
});
const gallery = [
  [
    "Calendarios",
    "/lockin/assets/es/6.webp",
    "Elige los calendarios del móvil, Google u Outlook. También puedes importar un horario desde un archivo ICS o una imagen y revisar las clases antes de guardarlas.",
    "Selección de calendarios y horarios en Android"
  ],
  [
    "Diseño",
    "/lockin/assets/es/8.webp",
    "Prueba un estilo con una semana de ejemplo. Amplía la vista y usa Ajustar posición para dejar espacio al reloj de Android.",
    "Vista previa del calendario semanal y controles de diseño"
  ],
  [
    "Tareas y hábitos",
    "/lockin/assets/es/10.webp",
    "Fija una tarea o un hábito en el fondo. Si Android bloquea los toques en la pantalla de bloqueo, puedes activar un botón en las notificaciones para completar la siguiente tarea fijada.",
    "Lista de tareas de ejemplo en el planificador"
  ],
  [
    "Enfoque",
    "/lockin/assets/es/14.webp",
    "Reserva 25 minutos para estudiar o ajusta la duración. En iPhone puedes consultar el tiempo restante en la pantalla de bloqueo mediante una actividad en directo.",
    "Temporizador de concentración de 25 minutos en Android"
  ],
  [
    "Tarjetas de estudio",
    "/lockin/assets/es/16.webp",
    "Importa un mazo y repasa una pregunta cada vez. Intenta recordar la respuesta antes de mostrarla y marca las tarjetas que ya conoces.",
    "Opciones para importar tarjetas de estudio y probar ejemplos"
  ],
  [
    "Vista mensual",
    "/lockin/assets/es/month.webp",
    "Consulta el mes y las citas de hoy en la pantalla de bloqueo. Toca la captura para ver de cerca cómo queda sobre el fondo de flores.",
    "Calendario mensual sobre una dalia con la agenda del día debajo"
  ]
];
const choices = $("#choices"),
  viewer = $("#viewer");
choices.innerHTML = gallery
  .map(([title]) => "<button><span>" + title + icon("chev") + "</span></button>")
  .join("");
function resizeChoices() {
  if (!matchMedia("(max-width:620px)").matches) return;
  const desc = $("strong", choices);
  choices.style.setProperty(
    "--top",
    Math.max(...$$("button", choices).map((b) => b.offsetTop + b.offsetHeight)) + "px"
  );
  choices.style.setProperty("--desc", desc.offsetHeight + 16 + "px");
}
let picture = 0;
function select(i) {
  picture = i;
  const [title, src, desc, alt] = gallery[i];
  $("strong", choices)?.remove();
  $$("button", choices).forEach((b, j) => {
    b.setAttribute("aria-pressed", i === j);
    if (i === j) b.insertAdjacentHTML("beforeend", "<strong>" + desc + "</strong>");
  });
  $("#shot").src = src;
  $("#shot").alt = alt;
  $("#zoom").setAttribute("aria-label", "Ampliar captura de " + title);
  resizeChoices();
}
$$("button", choices).forEach((b, i) => (b.onclick = () => select(i)));
select(0);
window.addEventListener("resize", resizeChoices);
const showPicture = pager(
  $(".pager", viewer),
  gallery.map((row) => row[0]),
  (i) => {
    select(i);
    $("img", viewer).src = gallery[i][1];
    $("img", viewer).alt = gallery[i][3];
  }
);
$("#zoom").onclick = () => {
  showPicture(picture);
  viewer.showModal();
};
swipe($("img", viewer), $(".pager", viewer));
document.addEventListener("keydown", (e) => {
  if (demo.open || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  if (!viewer.open && $("#inicio").getBoundingClientRect().bottom < 200) return;
  $(e.key === "ArrowLeft" ? ".prev" : ".next", viewer.open ? viewer : $("#pager")).click();
});
const guides = [
  [
    [
      "Elige una fuente",
      "En Android 8 o posterior, selecciona los calendarios del dispositivo, conecta Google u Outlook o importa tu horario. Solo puede estar activa una fuente a la vez."
    ],
    [
      "Prepara el diseño",
      "Activa los bloques que quieras ver y ajusta el espacio del reloj. En la vista previa, revisa qué títulos quedan visibles y oculta los datos sensibles."
    ],
    [
      "Aplica el fondo",
      "Pulsa «Aplicar fondo» y elige la pantalla de bloqueo si el sistema la ofrece. Bloquea el teléfono y enciéndelo para comprobar el resultado."
    ],
    "En Android, las conexiones a calendarios en línea y el reconocimiento de capturas requieren el modo de acceso para adultos. Los destinos del fondo dependen del fabricante."
  ],
  [
    [
      "Autoriza Calendario",
      "En iOS o iPadOS 17 o posterior, sincroniza Google u Outlook en el sistema y permite que LockIn lea tus calendarios. También puedes añadir clases locales o importar un horario."
    ],
    [
      "Guarda la imagen",
      "Elige el diseño, revisa la información visible y exporta la imagen a Fotos. Selecciónala en Ajustes, en la sección Fondo de pantalla."
    ],
    [
      "Añade widgets",
      "Mantén pulsada la pantalla de bloqueo y entra en Personalizar. Añade un widget de LockIn para consultar la próxima clase, las tareas o los hábitos."
    ],
    "La imagen exportada es estática. Repite la exportación cuando cambie el horario. El sistema controla cuándo se actualizan los widgets."
  ]
];
function guide(i) {
  $$("#platform button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  $("#guide").innerHTML =
    '<div class="steps">' +
    guides[i]
      .slice(0, 3)
      .map(
        ([title, body], j) =>
          "<article><b>Paso " + (j + 1) + "</b><h3>" + title + "</h3><p>" + body + "</p></article>"
      )
      .join("") +
    "</div><aside>" +
    icon("help") +
    guides[i][3] +
    "</aside>";
}
$$("#platform button").forEach((b, i) => (b.onclick = () => guide(i)));
guide(0);
