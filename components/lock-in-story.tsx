import Link from "next/link";
import { LockInPreview } from "@/components/lock-in-preview";
import { ProductScene } from "@/components/product-capture";
import { ProductEvidence } from "@/components/product-evidence";
import { ProductQuestions } from "@/components/product-questions";
import { external, route, type Locale } from "@/lib/site-data";

export function CurrentProductsAbout({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <section className="section lock-about" aria-labelledby="lock-about-title">
      <div className="page-wrap lock-about-layout">
        <div data-reveal>
          <p className="eyebrow">{en ? "What I’m building now" : "Lo que estoy creando ahora"}</p>
          <h2 id="lock-about-title">
            {en ? "Everyday attention, made tangible." : "La atención cotidiana, hecha tangible."}
          </h2>
        </div>
        <div data-reveal>
          <p>
            {en
              ? "LockIn started with my need to find class times and rooms without moving between apps. It now brings together calendar views, tasks, habits, focus sessions and small moments of study, with a preview that makes the result visible before applying it."
              : "LockIn nació de mi necesidad de consultar horarios y aulas sin recorrer varias aplicaciones. Ahora reúne calendarios, tareas, hábitos, sesiones de enfoque y pequeños repasos, con una vista previa para ver el resultado antes de aplicarlo."}
          </p>
          <p>
            {en
              ? "Setline brings the same thinking into the gym: record the set you actually did, adjust the rest you need, and review your own history. Training records stay local, with exportable backups."
              : "Setline lleva ese enfoque al gimnasio: registrar la serie que hiciste, ajustar el descanso que necesitas y revisar tu historial. Los registros se guardan localmente, con copias exportables."}
          </p>
          <div className="button-row">
            <Link className="arrow-link" href={route(locale, "/projects/lock-in/")}>
              {en ? "Explore LockIn" : "Conoce LockIn"} <span aria-hidden="true">→</span>
            </Link>
            <Link className="arrow-link" href={route(locale, "/projects/setline/")}>
              {en ? "Explore Setline" : "Conoce Setline"} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LockInStory({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const questions: readonly (readonly [question: string, answer: string])[] = en
    ? [
        [
          "Which calendars can I choose?",
          "Device calendars, Google Calendar and Microsoft / Outlook are available through separate sources. Calendar access is read-only. Choose calendars and privacy settings, or disable the calendar layout while keeping accounts connected."
        ],
        [
          "How do focus sessions and study cards work?",
          "Choose 25 minutes, 50 minutes or a custom duration, then start, pause or reset. Study cards accept TSV/TXT imports and a local read-only AnkiDroid bridge. LockIn recall tracking does not modify Anki reviews. Study examples use demonstration content."
        ],
        [
          "Will the wallpaper fit every phone?",
          "Android and the manufacturer control wallpaper placement. If LockIn is already on Home, some phones running Android 14 or later offer a separate lock screen when you apply it again. With a shared wallpaper, both screens show only the date by default."
        ],
        [
          "Can I download it now?",
          "Access is by invitation through Google Play internal testing. Ask for an invitation and use the approved Google account to open the tester link. The version you see can differ from the development build shown here."
        ]
      ]
    : [
        [
          "¿Qué calendarios puedo elegir?",
          "Calendarios del teléfono, Google Calendar y Microsoft / Outlook están disponibles mediante fuentes separadas. El acceso es de solo lectura. Elige calendarios y privacidad o desactiva el calendario del diseño manteniendo las cuentas conectadas."
        ],
        [
          "¿Cómo funcionan el enfoque y las tarjetas?",
          "Elige 25 o 50 minutos o una duración propia; inicia, pausa o reinicia. Las tarjetas admiten TSV/TXT y un puente local de lectura con AnkiDroid. El seguimiento de LockIn no modifica los repasos de Anki. La tarjeta fotografiada es un ejemplo, no una nueva conexión con cuentas."
        ],
        [
          "¿Encaja el fondo en cualquier móvil?",
          "Android y el fabricante deciden dónde aparece el fondo. Si LockIn ya está en Inicio, al aplicarlo de nuevo en algunos móviles con Android 14 o posterior puedes elegir un bloqueo independiente. Con un fondo compartido, ambas pantallas muestran solo la fecha por defecto."
        ],
        [
          "¿Ya puedo descargarla?",
          "El acceso a las pruebas internas de Google Play requiere invitación. Solicítala y abre el enlace con la cuenta de Google autorizada. La versión disponible puede ser distinta de la que se muestra aquí."
        ]
      ];
  return (
    <>
      <ProductEvidence product="lock-in" locale={locale} />
      <ProductScene
        id="lock-composition"
        locale={locale}
        eyebrow={en ? "01 / Information design" : "01 / Diseño de información"}
        title={
          en
            ? "A week at a desk. A room on the move."
            : "La semana en el escritorio, el aula de camino a clase."
        }
        assets={["lock-calendar", "lock-next"]}
      >
        <p>
          {en
            ? "When I plan my week, I need to see where the gaps are. Walking between buildings, I just need the next room. I designed two views of the same timetable around those different questions."
            : "Cuando organizo la semana quiero ver los huecos entre clases. De camino a otro edificio solo necesito saber el aula. Diseñé dos vistas del mismo horario a partir de esas dos preguntas."}
        </p>
        <p className="product-takeaway">
          {en
            ? "Student groups classes by day. Next up gives the next class more space and keeps later plans in a short list."
            : "Estudiante agrupa las clases por día. A continuación destaca la próxima clase y deja el resto en una lista breve."}
        </p>
      </ProductScene>
      <ProductScene
        id="lock-capacity"
        locale={locale}
        eyebrow={en ? "02 / Design and Planner" : "02 / Diseño y Planificador"}
        title={en ? "See what will fit." : "Comprueba qué cabe."}
        assets={["lock-editor", "lock-planner"]}
      >
        <p>
          {en
            ? "The editor and the wallpaper share layout code. You can try an example week before connecting a calendar, zoom in to check small text and move blocks away from the clock."
            : "El editor y el fondo comparten el código de distribución. Puedes probar una semana de ejemplo antes de conectar un calendario, ampliar la letra pequeña y apartar los bloques del reloj."}
        </p>
        <p>
          {en
            ? "If a saved study card disappears from the preview, Planner tells you when its section is hidden. You can switch it back on in Design without recreating the card."
            : "Si una tarjeta guardada desaparece de la vista previa, el Planificador te avisa cuando la sección está oculta. Puedes activarla de nuevo en Diseño sin volver a crear la tarjeta."}
        </p>
        <a className="arrow-link" href={en ? "/lockin/#features" : "/lockin/es/#features"}>
          {en ? "See what changed in LockIn" : "Ver las novedades de LockIn"}
        </a>
      </ProductScene>
      <ProductScene
        locale={locale}
        id="lock-physical"
        eyebrow={en ? "03 / On a real device" : "03 / En un dispositivo real"}
        title={en ? "From preview to a real lock screen." : "De la vista previa a un bloqueo real."}
        assets={en ? ["lock-locked-focus"] : ["lock-locked-study", "lock-locked-focus"]}
      >
        <p>
          {en
            ? "Habits and focus appear within the actual system lock screen, alongside Android’s clock and controls."
            : "Tarjetas, hábitos y enfoque aparecen en el bloqueo real, junto al reloj y los controles de Android."}
        </p>
        <p className="product-takeaway">
          {en
            ? "Selected checks on OnePlus · Version 0.1.9 · 12 October 2026."
            : "Comprobaciones seleccionadas en OnePlus · Versión 0.1.9 · 12 de octubre de 2026."}
        </p>
      </ProductScene>
      <section className="section page-wrap lock-demo-layout" aria-labelledby="lock-demo-title">
        <div data-reveal>
          <p className="eyebrow">
            {en ? "Explore the interaction concept" : "Explora el concepto de interacción"}
          </p>
          <h2 id="lock-demo-title">
            {en ? "A week you can scan." : "Una semana que puedes recorrer."}
          </h2>
          <p>
            {en
              ? "This simplified web illustration isolates day selection with five sample weekdays. Use the buttons or keyboard to explore the fictional agenda. The product captures above show the Android implementation."
              : "Esta ilustración web simplificada permite seleccionar cinco días de ejemplo. Usa los botones o el teclado para explorar la agenda ficticia. Las capturas anteriores muestran la implementación Android."}
          </p>
        </div>
        <LockInPreview locale={locale} />
      </section>
      <ProductQuestions locale={locale} id="lock-faq" questions={questions} />
      <section className="section product-access" aria-labelledby="lock-access-title">
        <div className="page-wrap">
          <p className="eyebrow">
            {en ? "Google Play / internal testing" : "Google Play / pruebas internas"}
          </p>
          <h2 id="lock-access-title">{en ? "Try it as a tester." : "Pruébala como tester."}</h2>
          <p>
            {en
              ? "Request access to the Android test channel. Already approved? Open the tester page with the Google account enabled for the test."
              : "Solicita acceso al canal de pruebas Android. Si ya estás autorizado, abre la página de testers con la cuenta de Google habilitada."}
          </p>
          <div className="button-row">
            <a className="button button-primary" href={external.linkedin}>
              {en ? "Request tester access" : "Solicitar acceso de tester"}
            </a>
            <a
              className="arrow-link"
              href="https://play.google.com/apps/internaltest/4701369259894947094"
              target="_blank"
              rel="noreferrer"
            >
              {en ? "Already a tester? Open Google Play" : "¿Ya eres tester? Abrir Google Play"}{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
