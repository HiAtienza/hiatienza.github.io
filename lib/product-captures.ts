import type { Locale } from "@/lib/site-data";
import type { MobileProjectSlug } from "@/lib/mobile-products";

interface Capture {
  product: MobileProjectSlug;
  src: string;
  english?: { src: string; width: number; height: number };
  width: number;
  height: number;
  copy: Record<Locale, { title: string; caption: string; alt: string }>;
}

function lockScreen(file: string, copy: Capture["copy"], width = 720, height = 1480) {
  return {
    product: "lock-in",
    src: "/lockin/assets/es/" + file + ".webp",
    width,
    height,
    english: { src: "/lockin/assets/en/" + file + ".webp", width, height },
    copy
  } satisfies Capture;
}

export const productCaptures = {
  "lock-home": lockScreen("7", {
    en: {
      title: "Choosing a look",
      caption:
        "Design pairs a layout with artwork so you can compare them before applying a wallpaper.",
      alt: "LockIn’s dark Design gallery shows the same week over a lake and a glacier."
    },
    es: {
      title: "Elegir un estilo",
      caption:
        "Diseño combina cada distribución con una imagen para comparar estilos antes de aplicar el fondo.",
      alt: "La galería de Diseño muestra la misma semana sobre un lago y un glaciar."
    }
  }),
  "lock-modules": lockScreen(
    "week",
    {
      en: {
        title: "Week and agenda",
        caption: "A sample week and today’s rooms on a live Android wallpaper.",
        alt: "Android lock screen showing a weekly timetable above Wednesday’s classes on a Japanese print."
      },
      es: {
        title: "Semana y agenda",
        caption: "Un horario de ejemplo y las aulas del día en un fondo animado de Android.",
        alt: "Horario semanal y clases del miércoles sobre una estampa japonesa en la pantalla de bloqueo."
      }
    },
    1080,
    2424
  ),
  "lock-calendar": lockScreen(
    "student",
    {
      en: {
        title: "Several days at once",
        caption: "A compact row for each day leaves space for rooms and start times.",
        alt: "Student layout with two Tuesday classes side by side under the Android clock."
      },
      es: {
        title: "Varios días a la vez",
        caption: "Una fila por día deja espacio para las aulas y las horas de inicio.",
        alt: "Diseño Estudiante con dos clases del martes en paralelo bajo el reloj de Android."
      }
    },
    1080,
    2424
  ),
  "lock-next": lockScreen(
    "next",
    {
      en: {
        title: "The next class",
        caption: "The room and start time take priority between classes.",
        alt: "Next up shows Field methods at 10:30 in Studio 3, with the rest of the day below."
      },
      es: {
        title: "La próxima clase",
        caption: "Entre clases, el aula y la hora de inicio pasan a primer plano.",
        alt: "A continuación muestra Métodos de campo a las 10:30 en el Taller 3 y las clases posteriores."
      }
    },
    1080,
    2424
  ),
  "lock-editor": lockScreen("8", {
    en: {
      title: "Adjust the layout",
      caption: "Zoom in to check the text, then move blocks clear of the clock.",
      alt: "LockIn’s layout editor with zoom, photo, background and content controls."
    },
    es: {
      title: "Ajustar el diseño",
      caption:
        "Amplía el texto para comprobar si se lee y mueve los bloques para dejar sitio al reloj.",
      alt: "Editor de LockIn con controles de ampliación, foto, fondo y contenido."
    }
  }),
  "lock-planner": lockScreen("20", {
    en: {
      title: "A hidden section",
      caption: "The preview explains why a saved item is missing and where to show it again.",
      alt: "Planner’s live preview with a notice to enable the hidden block in Design."
    },
    es: {
      title: "Una sección oculta",
      caption:
        "La vista previa explica por qué falta un elemento guardado y dónde volver a mostrarlo.",
      alt: "Vista previa del Planificador con un aviso para activar el bloque oculto en Diseño."
    }
  }),
  "lock-locked-study": {
    product: "lock-in",
    src: "/images/lock-in/locked-study.webp",
    width: 1080,
    height: 2376,
    copy: {
      en: {
        title: "Study on a real locked screen",
        caption:
          "OnePlus · 0.1.9 · 12 Oct 2026 · example study card. The clock, fingerprint and camera controls belong to Android.",
        alt: "Study on a real locked screen. OnePlus · 0.1.9 · 12 Oct 2026 · example study card. The clock, fingerprint and camera controls belong to Android."
      },
      es: {
        title: "Estudio en un bloqueo real",
        caption:
          "OnePlus · 0.1.9 · 12 oct 2026 · tarjeta de ejemplo. Reloj, huella y cámara pertenecen a Android.",
        alt: "Estudio en un bloqueo real. OnePlus · 0.1.9 · 12 oct 2026 · tarjeta de ejemplo. Reloj, huella y cámara pertenecen a Android."
      }
    }
  },
  "lock-locked-focus": {
    product: "lock-in",
    src: "/images/lock-in/locked-focus.webp",
    width: 1080,
    height: 2376,
    copy: {
      en: {
        title: "Habits and focus in place",
        caption:
          "OnePlus · 0.1.9 · 12 Oct 2026 · sample habits and timer. Selected physical checks; compatibility on other models remains device-specific.",
        alt: "Habits and focus in place. OnePlus · 0.1.9 · 12 Oct 2026 · sample habits and timer. Selected physical checks; compatibility on other models remains device-specific."
      },
      es: {
        title: "Hábitos y enfoque en el fondo",
        caption:
          "OnePlus · 0.1.9 · 12 oct 2026 · hábitos y temporizador de ejemplo. Comprobaciones físicas seleccionadas; la compatibilidad depende del modelo.",
        alt: "Hábitos y enfoque en el fondo. OnePlus · 0.1.9 · 12 oct 2026 · hábitos y temporizador de ejemplo. Comprobaciones físicas seleccionadas; la compatibilidad depende del modelo."
      }
    }
  },
  "setline-routine": {
    product: "setline",
    src: "/images/setline/routine.webp",
    width: 390,
    height: 844,
    english: { src: "/images/setline/routine-en.webp", width: 390, height: 844 },
    copy: {
      en: {
        title: "Your routine, ready to repeat",
        caption:
          "Saved routine with edit and start actions. English web demo · synthetic data · 3 Nov 2026.",
        alt: "Saved routine with edit and start actions. English web demo · synthetic data · 3 Nov 2026."
      },
      es: {
        title: "Tu rutina, lista para repetir",
        caption:
          "Rutina propia guardada con acciones de editar e iniciar. Captura de QA · ejercicios y objetivos sintéticos · oct 2026.",
        alt: "Tu rutina, lista para repetir. Rutina propia guardada con acciones de editar e iniciar. Captura de QA · ejercicios y objetivos sintéticos · oct 2026."
      }
    }
  },
  "setline-editor": {
    product: "setline",
    src: "/images/setline/routine-editor.webp",
    width: 390,
    height: 1509,
    english: { src: "/images/setline/editor-en.webp", width: 390, height: 844 },
    copy: {
      en: {
        title: "A structure you can adapt",
        caption:
          "Routine editor with target sets, rep range, rest and notes. English web demo · synthetic data · 3 Nov 2026.",
        alt: "Routine editor with target sets, rep range, rest and notes. English web demo · synthetic data · 3 Nov 2026."
      },
      es: {
        title: "Una estructura que puedes adaptar",
        caption:
          "Editor de borrador: orden, series, reps objetivo, descanso y notas. Captura de QA · datos sintéticos · oct 2026.",
        alt: "Una estructura que puedes adaptar. Editor de borrador: orden, series, reps objetivo, descanso y notas. Captura de QA · datos sintéticos · oct 2026."
      }
    }
  },
  "setline-entry": {
    product: "setline",
    src: "/images/setline/numeric-entry.webp",
    width: 390,
    height: 844,
    english: { src: "/images/setline/entry-en.webp", width: 390, height: 844 },
    copy: {
      en: {
        title: "A keypad that understands the field",
        caption:
          "Weight keypad with 2.5 / 5 kg adjustments and Apply / Cancel. English web demo · synthetic data · 3 Nov 2026.",
        alt: "Weight keypad with 2.5 / 5 kg adjustments and Apply / Cancel. English web demo · synthetic data · 3 Nov 2026."
      },
      es: {
        title: "Un teclado que entiende el campo",
        caption:
          "Entrada de peso con saltos de 2,5 / 5 kg y Aplicar / Cancelar. Captura de QA encuadrada en el teclado; la imagen de fondo no cargó en la captura completa.",
        alt: "Un teclado que entiende el campo. Entrada de peso con saltos de 2,5 / 5 kg y Aplicar / Cancelar. Captura de QA encuadrada en el teclado; la imagen de fondo no cargó en la captura completa."
      }
    }
  },
  "setline-progress": {
    product: "setline",
    src: "/images/setline/progress.webp",
    width: 390,
    height: 844,
    english: { src: "/images/setline/progress-en.webp", width: 390, height: 844 },
    copy: {
      en: {
        title: "A trend you can inspect",
        caption:
          "SVG strength chart and exercise history. The 1RM values are mathematical estimates. English web demo · synthetic data · 3 Nov 2026.",
        alt: "SVG strength chart and exercise history. The 1RM values are mathematical estimates. English web demo · synthetic data · 3 Nov 2026."
      },
      es: {
        title: "Una tendencia que puedes consultar",
        caption:
          "Gráficos SVG con filtros por ejercicio y 1RM estimado. Captura de QA · historial sintético; las cifras son estimaciones matemáticas.",
        alt: "Una tendencia que puedes consultar. Gráficos SVG con filtros por ejercicio y 1RM estimado. Captura de QA · historial sintético; las cifras son estimaciones matemáticas."
      }
    }
  },
  "setline-template": {
    product: "setline",
    src: "/images/setline/session-template.webp",
    width: 1080,
    height: 2376,
    english: { src: "/images/setline/template-en.webp", width: 390, height: 844 },
    copy: {
      en: {
        title: "A completed session becomes a routine",
        caption:
          "Completed free-workout summary with Save as new routine. English web demo · synthetic data · 3 Nov 2026.",
        alt: "Completed free-workout summary with Save as new routine. English web demo · synthetic data · 3 Nov 2026."
      },
      es: {
        title: "Una sesión terminada se convierte en rutina",
        caption:
          "Resumen de sesión libre y Guardar como nueva rutina. QA físico · series sintéticas · oct 2026; el aviso de récord es transitorio.",
        alt: "Una sesión terminada se convierte en rutina. Resumen de sesión libre y Guardar como nueva rutina. QA físico · series sintéticas · oct 2026; el aviso de récord es transitorio."
      }
    }
  }
} as const satisfies Record<string, Capture>;

export type CaptureId = keyof typeof productCaptures;
