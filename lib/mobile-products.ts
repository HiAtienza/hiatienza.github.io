import type { Locale, Project, ProjectSlug } from "@/lib/site-data";

export type MobileProjectSlug = Extract<ProjectSlug, "lock-in" | "setline">;

// LockIn development builds and Google Play tester access are tracked separately.
export const mobileProjects = {
  en: {
    "lock-in": {
      slug: "lock-in",
      order: "01",
      name: "LockIn",
      context: "Independent Android product · planning, focus and study",
      problem:
        "You unlock your phone to find a classroom and get pulled into a social feed. What if you could see the room and the time before unlocking?",
      role: "Product concept, interaction design, Android development and release coordination, with Codex-assisted implementation",
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "Flow / StateFlow",
        "DataStore",
        "Canvas",
        "Microsoft Graph"
      ],
      status: "Android 0.1.12 · Build 14 · In development",
      summary:
        "I designed six Android lock screen layouts for moments like the walk between classes. The editor shows how the timetable fits around the clock and lets me choose which details stay private.",
      facts: [
        {
          title: "A layout with priorities",
          text: "Calendar and day details keep priority when enabled. Planner modules use the remaining space; a capacity warning explains which items are hidden while keeping them saved. Turning the calendar off frees the layout without disconnecting accounts."
        },
        {
          title: "One scene, from preview to wallpaper",
          text: "Planner, Design and the wallpaper reuse the same scene and geometry. Shared previews make space constraints visible during configuration. Canvas and WallpaperService render the Android surface; refresh responds to meaningful changes."
        },
        {
          title: "What the lock screen can show",
          text: "CalendarContract, Google Calendar API and Microsoft Graph supply read-only calendar data. I separated calendar access from what appears on screen. People can hide event details or show only busy times, and switch to Discreet mode from Android Quick Settings."
        },
        {
          title: "Focus and recall with clear boundaries",
          text: "Start, pause or reset a focus session. Study cards support TSV/TXT import and a local read-only AnkiDroid bridge with field mapping. Recall tracking stays in LockIn and does not grade or change Anki reviews."
        }
      ],
      limitation:
        "The design examples use Android emulator captures with sample data. The earlier OnePlus checks are labelled by version. Android controls wallpaper placement and may intercept touches on the lock screen.",
      next: "Compare the time it takes to find a classroom in Student and Next up, including with larger text and different system clocks."
    },
    setline: {
      slug: "setline",
      order: "03",
      name: "Setline",
      context: "Independent Android product · local-first strength training",
      problem:
        "Between sets, I need to record what I did, remember the last load and know when to start again. The interface should keep that context close, even without a connection.",
      role: "Product requirements, UX priorities, data workflows and physical QA coordination, with Codex-assisted implementation",
      tech: ["JavaScript", "TypeScript", "Capacitor", "IndexedDB", "Android Java", "SVG"],
      status: "Google Play internal testing · Android 1.4.0 (9) · installation checked on OnePlus",
      summary:
        "Train. Remember. Repeat. Log actual sets, reuse previous loads, create your own routines and explore estimated strength progress. Training records stay on the device, with exportable backups.",
      facts: [
        {
          title: "Planned is different from performed",
          text: "Targets remain a reference; actual repetitions drive the record and estimated 1RM. Previous weights are an editable starting point. A new session begins with pending sets and empty actual reps."
        },
        {
          title: "A routine is a reusable structure",
          text: "Routine templates and session snapshots are independent. Edit exercises, order, sets, rep ranges, rest and notes in an isolated draft. Saving a completed free workout as a routine opens a prefilled editor without copying completion flags or personal records."
        },
        {
          title: "Continuity through local data",
          text: "IndexedDB stores records and custom routines with transactional persistence. JSON export and native Android sharing provide backups; the system file picker restores them, including custom_routines. SVG charts show the last ten sessions per exercise."
        },
        {
          title: "Rest survives beyond the screen",
          text: "Remaining time comes from an absolute end timestamp. Capacitor connects the web interface to Android AlarmManager, a receiver and an alert service. Screen-off sound and vibration were checked on OnePlus with the required permissions and battery settings."
        }
      ],
      limitation:
        "The 1RM chart is an estimate, not a measured maximum or a training prescription. Screen-off alerts were validated on OnePlus and depend on permissions and manufacturer settings. The optional Google Calendar connection is web-only; Android supports ICS export. Integrated programmes are catalogue content, not programmes authored for this project.",
      next: "Continue refining routine discovery and input, and extend backup recovery and rest-alert validation to additional Android devices."
    }
  },
  es: {
    "lock-in": {
      slug: "lock-in",
      order: "01",
      name: "LockIn",
      context: "Producto Android independiente · planificación, enfoque y estudio",
      problem:
        "Desbloqueas el móvil para buscar el aula y acabas en Instagram. ¿Y si pudieras ver la hora y el aula antes de desbloquearlo?",
      role: "Concepto de producto, diseño de interacción, desarrollo Android y coordinación de versiones, con implementación asistida por Codex",
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "Flow / StateFlow",
        "DataStore",
        "Canvas",
        "Microsoft Graph"
      ],
      status: "Android 0.1.12 · Compilación 14 · En desarrollo",
      summary:
        "Diseñé seis vistas para la pantalla de bloqueo de Android pensando en momentos como el camino entre dos clases. El editor muestra cómo encaja el horario junto al reloj y puedo elegir qué datos mantener en privado.",
      facts: [
        {
          title: "Una distribución con prioridades",
          text: "El calendario y el detalle del día mantienen prioridad cuando están activos. Los módulos de Planner usan el espacio restante; un aviso explica qué elementos quedan ocultos y los conserva guardados. Desactivar el calendario libera espacio sin desconectar las cuentas."
        },
        {
          title: "Una misma escena, de la vista previa al fondo",
          text: "Planner, Design y el fondo reutilizan escena y geometría. La vista previa compartida muestra los límites de espacio durante la configuración. Canvas y WallpaperService dibujan la superficie Android; las actualizaciones responden a cambios significativos."
        },
        {
          title: "Qué se ve con el móvil bloqueado",
          text: "CalendarContract, Google Calendar API y Microsoft Graph aportan calendarios de solo lectura. Separé el acceso al calendario de lo que se ve en pantalla. Cada persona puede ocultar detalles o mostrar solo las horas ocupadas y activar el modo discreto desde los ajustes rápidos de Android."
        },
        {
          title: "Enfoque y repaso con límites claros",
          text: "Inicia, pausa o reinicia una sesión de enfoque. Las tarjetas admiten TSV/TXT y un puente local de lectura con AnkiDroid y asignación de campos. El seguimiento queda en LockIn y no califica ni modifica los repasos de Anki."
        }
      ],
      limitation:
        "Los ejemplos de diseño usan capturas de un emulador Android con datos de ejemplo. Las pruebas anteriores en OnePlus indican su versión. Android controla dónde aparece el fondo y puede interceptar los toques en la pantalla de bloqueo.",
      next: "Comparar cuánto se tarda en encontrar un aula en Estudiante y A continuación con texto ampliado y distintos relojes del sistema."
    },
    setline: {
      slug: "setline",
      order: "03",
      name: "Setline",
      context: "Producto Android independiente · entrenamiento de fuerza con datos locales",
      problem:
        "Entre series necesito registrar lo que hice, recordar la última carga y saber cuándo volver a empezar. La interfaz debe mantener ese contexto a mano, también sin conexión.",
      role: "Requisitos de producto, prioridades de UX, flujos de datos y coordinación de QA físico, con implementación asistida por Codex",
      tech: ["JavaScript", "TypeScript", "Capacitor", "IndexedDB", "Android Java", "SVG"],
      status:
        "Pruebas internas de Google Play · Android 1.4.0 (9) · instalación comprobada en OnePlus",
      summary:
        "Entrena. Recuerda. Repite. Registra series reales, recupera cargas anteriores, crea rutinas propias y consulta el progreso de fuerza estimado. Los registros quedan en el dispositivo, con copias exportables.",
      facts: [
        {
          title: "Lo planeado se separa de lo realizado",
          text: "Los objetivos permanecen como referencia; las repeticiones reales alimentan el registro y el 1RM estimado. Los pesos previos son un punto de partida editable. Una sesión nueva comienza con series pendientes y repeticiones reales vacías."
        },
        {
          title: "Una rutina es una estructura reutilizable",
          text: "Las plantillas y los snapshots de sesión son independientes. Edita ejercicios, orden, series, rangos, descansos y notas en un borrador aislado. Guardar una sesión libre como rutina abre un editor preparado sin copiar marcas de completado ni récords."
        },
        {
          title: "Continuidad con datos locales",
          text: "IndexedDB guarda registros y rutinas propias con persistencia transaccional. La exportación JSON y el diálogo nativo de compartir crean copias; el selector de archivos del sistema las restaura, incluido custom_routines. Los gráficos SVG muestran las últimas diez sesiones por ejercicio."
        },
        {
          title: "El descanso continúa con la pantalla apagada",
          text: "El tiempo restante se calcula desde una fecha de fin absoluta. Capacitor conecta la interfaz web con AlarmManager, un receptor y un servicio de alerta Android. Sonido y vibración se comprobaron en OnePlus con permisos y batería configurados."
        }
      ],
      limitation:
        "El gráfico de 1RM es una estimación, no un máximo medido ni una prescripción deportiva. Las alertas se validaron en OnePlus y dependen de permisos y ajustes del fabricante. La conexión opcional a Google Calendar es solo web; Android permite exportar ICS. Los programas integrados son contenido de catálogo, sin atribuir su autoría a este proyecto.",
      next: "Seguir afinando la elección de rutinas y la entrada de datos, y ampliar la validación de restauración y alertas a otros dispositivos Android."
    }
  }
} satisfies Record<Locale, Record<MobileProjectSlug, Project>>;
