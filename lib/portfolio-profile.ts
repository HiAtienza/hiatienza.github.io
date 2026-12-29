import type { Locale, ProjectSlug } from "@/lib/site-data";

interface ProfileCopy {
  goal: string;
  portraitNote: string;
  introduction: string;
  proof: readonly { label: string; title: string; text: string; path: string }[];
  strengths: {
    label: string;
    title: string;
    intro: string;
    items: readonly { title: string; text: string; example: string; slug: ProjectSlug }[];
  };
  direction: {
    label: string;
    title: string;
    body: string;
    next: string;
    skills: readonly (readonly [string, string])[];
  };
  story: { label: string; title: string; text: string; link: string };
}

export const profileCopy = {
  en: {
    goal: "Looking for software engineering and product-development internships.",
    portraitNote: "From Madrid to Suzhou. Building, studying and learning along the way.",
    introduction:
      "Two Android products and a supervised research prototype: different contexts, the same attention to clear interactions and reliable data.",
    proof: [
      {
        label: "Product development",
        title: "LockIn",
        text: "Compare six Android lock screen layouts with a sample timetable.",
        path: "/#lock-in"
      },
      {
        label: "Supervised research",
        title: "VIDEO-RESCUE",
        text: "Web prototyping and human-AI coordination at XJTLU.",
        path: "/research/"
      },
      {
        label: "My next step",
        title: "Learn with a team",
        text: "Contribute to useful Android and web products through an internship.",
        path: "/#contact"
      }
    ],
    strengths: {
      label: "What I bring",
      title: "Product thinking, supported by engineering.",
      intro:
        "The projects show how I connect a person’s next action to the code, data and checks that make it work.",
      items: [
        {
          title: "Make an interaction clear",
          text: "In LockIn, I show what happens when a full timetable leaves too little space for a study card. The preview tells you where to bring the card back.",
          example: "See the layout decisions",
          slug: "lock-in"
        },
        {
          title: "Keep data useful over time",
          text: "Think through the next session, the next edit and backup recovery. Setline separates routine templates from completed sessions and keeps previous loads editable.",
          example: "See routines and local data",
          slug: "setline"
        },
        {
          title: "Connect technical work and people",
          text: "Build within a research team, support study work and explain what the interface knows. VIDEO-RESCUE keeps reports and unknowns visible to the person deciding.",
          example: "See the research contribution",
          slug: "video-rescue"
        }
      ]
    },
    direction: {
      label: "My direction",
      title: "Software engineering first. People throughout.",
      body: "I want to develop as a software engineer who can carry a useful idea through its interface, data and delivery. Android and web product work give me practical experience; research opens a path toward Human-Centered AI and Human-AI Interaction.",
      next: "I’m also interested in Behavioral Technology and learning tools: how software can help people organise, practise and understand information.",
      skills: [
        ["Android", "Kotlin · Jetpack Compose · DataStore · Capacitor"],
        ["Web and data", "JavaScript · TypeScript · React · Next.js · IndexedDB · SQLite"],
        [
          "Quality and delivery",
          "Unit / integration tests · Playwright · Physical Android QA · Signed app bundles"
        ]
      ]
    },
    story: {
      label: "The person behind the projects",
      title: "Learning by building, between Spain and China.",
      text: "I studied software engineering at U-TAD in Madrid before moving to XJTLU. Tutoring and multicultural customer service taught me to listen and adapt explanations. I bring that experience to the way I design, develop and discuss software.",
      link: "Read my story and how I work"
    }
  },
  es: {
    goal: "Busco prácticas de ingeniería de software y desarrollo de producto.",
    portraitNote: "De Madrid a Suzhou. Construyendo, estudiando y aprendiendo en el camino.",
    introduction:
      "Dos productos Android y un prototipo de investigación supervisada: contextos distintos, la misma atención a las interacciones claras y los datos fiables.",
    proof: [
      {
        label: "Desarrollo de producto",
        title: "LockIn",
        text: "Compara seis diseños de bloqueo de Android con un horario de ejemplo.",
        path: "/#lock-in"
      },
      {
        label: "Investigación supervisada",
        title: "VIDEO-RESCUE",
        text: "Prototipado web y coordinación persona-IA en XJTLU.",
        path: "/research/"
      },
      {
        label: "Mi siguiente paso",
        title: "Aprender en equipo",
        text: "Aportar a productos Android y web útiles mediante unas prácticas.",
        path: "/#contact"
      }
    ],
    strengths: {
      label: "Qué puedo aportar",
      title: "Pensar el producto y sostenerlo con ingeniería.",
      intro:
        "Los proyectos muestran cómo conecto la próxima acción de una persona con el código, los datos y las comprobaciones que la hacen posible.",
      items: [
        {
          title: "Hacer clara una interacción",
          text: "En LockIn, si el horario deja poco espacio para una tarjeta de estudio, la vista previa explica dónde recuperarla.",
          example: "Ver las decisiones de distribución",
          slug: "lock-in"
        },
        {
          title: "Cuidar la continuidad de los datos",
          text: "Pensar en la siguiente sesión, la próxima edición y la recuperación de una copia. Setline separa plantillas e historial y mantiene editables las cargas anteriores.",
          example: "Ver rutinas y datos locales",
          slug: "setline"
        },
        {
          title: "Conectar trabajo técnico y personas",
          text: "Construir dentro de un equipo de investigación, apoyar el estudio y explicar qué sabe la interfaz. VIDEO-RESCUE muestra informes e incógnitas a quien toma la decisión.",
          example: "Ver mi aportación a la investigación",
          slug: "video-rescue"
        }
      ]
    },
    direction: {
      label: "Hacia dónde quiero ir",
      title: "Ingeniería de software, con las personas presentes.",
      body: "Quiero crecer como ingeniero de software capaz de llevar una idea útil hasta su interfaz, datos y entrega. Los productos Android y web me dan experiencia práctica; la investigación abre una dirección hacia Human-Centered AI y la interacción persona-IA.",
      next: "También me interesan la tecnología del comportamiento y las herramientas de aprendizaje: cómo el software puede ayudar a organizarse, practicar y entender información.",
      skills: [
        ["Android", "Kotlin · Jetpack Compose · DataStore · Capacitor"],
        ["Web y datos", "JavaScript · TypeScript · React · Next.js · IndexedDB · SQLite"],
        [
          "Calidad y entrega",
          "Pruebas unitarias / integración · Playwright · QA físico Android · App bundles firmados"
        ]
      ]
    },
    story: {
      label: "La persona detrás de los proyectos",
      title: "Aprender construyendo, entre España y China.",
      text: "Estudié ingeniería del software en U-TAD, Madrid, antes de trasladarme a XJTLU. La tutoría y la atención al cliente multicultural me enseñaron a escuchar y adaptar las explicaciones. Llevo esa experiencia a cómo diseño, desarrollo y explico el software.",
      link: "Conocer mi historia y cómo trabajo"
    }
  }
} as const satisfies Record<Locale, ProfileCopy>;

interface ProjectPerspective {
  usage: string;
  link: string;
  summary: string;
  contribution: string;
  focus: string;
  learning: string;
  connection: string;
}
export const projectPerspectives = {
  en: {
    "lock-in": {
      usage: "Google Play internal testers. I checked an earlier version on a OnePlus.",
      link: "Explore the design and try the demo",
      summary:
        "On my way to class I need a room number. Planning a study session, I need a gap in my week. I designed six ways to read the same calendar without unlocking my phone.",
      contribution:
        "I built the Android editor and live wallpaper around the same layout code, so I could preview each change alongside the clock.",
      focus: "Interaction design · Kotlin and Jetpack Compose · Android live wallpaper",
      learning:
        "Hiding a block to make space can look like data loss. I added a message to the preview that explains where the saved item went and how to show it again.",
      connection:
        "I design for two audiences on a lock screen. I need to read my schedule at a glance, and I need to choose how much someone next to me can see."
    },
    setline: {
      usage:
        "The internal Play installation was verified on a OnePlus. Separate Android tests used sample workouts to check routine reuse and backup recovery.",
      link: "Follow a set into the next workout",
      summary:
        "I built a workout log that remembers the last weight without counting reps before they happen. A finished session can become a routine while its original record stays intact.",
      contribution:
        "Product requirements, UX priorities, local-data workflows and physical QA coordination.",
      focus: "Touch interaction · State models · Local persistence",
      learning:
        "Reusing a routine should preserve its structure without copying a completed workout. That distinction shapes the data model, input flow and backup checks.",
      connection:
        "Setline complements LockIn with deeper work on input, session history, persistence and recovery."
    },
    "video-rescue": {
      usage:
        "Participants took coordinator and searcher roles in the supervised study. The November dispatch flow was exercised locally between two browsers with synthetic mission data.",
      link: "Follow an order from review to receipt",
      summary:
        "I helped build a web workspace for search exercises. A coordinator can open the original field report, send a reviewed task and see when the operator acknowledges it.",
      contribution:
        "Web prototype development and support for study design, sessions and analysis within a two-student team.",
      focus: "Web systems · Human-AI Interaction · Team research",
      learning:
        "An AI answer must make its supporting information and unknowns inspectable. Supplying selected positions and sectors makes the source of spatial advice traceable.",
      connection:
        "This work complements the Android products with web development, collaborative research and human responsibility in AI interfaces."
    }
  },
  es: {
    "lock-in": {
      usage:
        "Participantes de las pruebas internas de Google Play. Comprobé una versión anterior en un OnePlus.",
      link: "Ver el diseño y probar la demo",
      summary:
        "De camino a clase necesito el número del aula. Para organizar una sesión de estudio busco un hueco en la semana. Diseñé seis formas de consultar el mismo calendario sin desbloquear el móvil.",
      contribution:
        "Desarrollé el editor y el fondo animado de Android con el mismo código de distribución para ver cómo encaja cada cambio junto al reloj.",
      focus: "Diseño de interacción · Kotlin y Jetpack Compose · Fondo animado de Android",
      learning:
        "Cuando un bloque desaparece por falta de espacio, parece que se han perdido los datos. Añadí un aviso en la vista previa para explicar dónde sigue guardado y cómo volver a mostrarlo.",
      connection:
        "Al diseñar la pantalla de bloqueo pienso también en quien está a mi lado. Necesito consultar mi horario de un vistazo y decidir qué detalles quedan a la vista de otras personas."
    },
    setline: {
      usage:
        "La instalación interna de Play se comprobó en un OnePlus. En pruebas separadas de Android se usaron sesiones de ejemplo para verificar rutinas y restaurar copias.",
      link: "Seguir una serie hasta el siguiente entrenamiento",
      summary:
        "Desarrollé un registro de entrenamiento que recuerda la última carga y espera a que anotes las repeticiones que has hecho. Una sesión terminada puede convertirse en rutina y conservar su historial.",
      contribution:
        "Requisitos de producto, prioridades de UX, flujos de datos locales y coordinación de QA físico.",
      focus: "Interacción táctil · Modelos de estado · Persistencia local",
      learning:
        "Reutilizar una rutina debe conservar su estructura sin copiar un entrenamiento completado. Esa diferencia orienta el modelo de datos, la entrada y las pruebas de restauración.",
      connection:
        "Setline complementa LockIn con más trabajo sobre entrada de datos, historial de sesiones, persistencia y recuperación."
    },
    "video-rescue": {
      usage:
        "En el estudio supervisado hubo participantes en los roles de coordinación y búsqueda. El flujo de despacho de noviembre se comprobó en dos navegadores locales con datos de misión sintéticos.",
      link: "Seguir una orden hasta su recepción",
      summary:
        "Ayudé a desarrollar un espacio web para ejercicios de búsqueda. El coordinador puede consultar el informe original, revisar una orden y ver cuándo el operador confirma que la ha recibido.",
      contribution:
        "Desarrollo de prototipo web y apoyo al diseño del estudio, sesiones y análisis dentro de un equipo de dos estudiantes.",
      focus: "Sistemas web · Interacción persona-IA · Investigación en equipo",
      learning:
        "Una respuesta de IA debe permitir revisar los informes que la apoyan y sus incógnitas. Proporcionar posiciones y sectores seleccionados permite rastrear el origen de una sugerencia espacial.",
      connection:
        "Este trabajo complementa los productos Android con desarrollo web, investigación colaborativa y responsabilidad humana en las interfaces de IA."
    }
  }
} as const satisfies Record<Locale, Record<ProjectSlug, ProjectPerspective>>;
