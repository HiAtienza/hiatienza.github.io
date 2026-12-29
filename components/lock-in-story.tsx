import Link from "next/link";
import { LockInPreview } from "@/components/lock-in-preview";
import { ProductScene } from "@/components/product-capture";
import { ProductEvidence } from "@/components/product-evidence";
import { ProductQuestions } from "@/components/product-questions";
import { external, route, type Locale } from "@/lib/site-data";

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
          "What do the four Android widgets do?",
          "Quick agenda shows appointments and tasks. Habits lets you check off a habit. Study cards brings a prompt to the home screen. On compatible lock screens, Next event shows the date and time while keeping the title and place private."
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
          "¿Para qué sirven los cuatro widgets de Android?",
          "Agenda rápida reúne citas y tareas. Hábitos permite marcar lo que ya has hecho. Tarjetas de estudio sirve para repasar desde la pantalla de inicio. En pantallas de bloqueo compatibles, Próximo evento muestra la fecha y la hora y mantiene ocultos el título y el lugar."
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
      <section
        id="lock-demo"
        className="section page-wrap lock-demo-layout"
        aria-labelledby="lock-demo-title"
      >
        <div data-reveal>
          <p className="eyebrow">
            {en ? "Interactive example · Privacy" : "Ejemplo interactivo · Privacidad"}
          </p>
          <h2 id="lock-demo-title">
            {en ? "What can the person beside you see?" : "¿Qué ve quien está a tu lado?"}
          </h2>
          <p>
            {en
              ? "On Wednesday, a doctor’s appointment sits next to a class and a lunch break. Turn on “Busy times only” to keep the times visible while hiding titles and locations across the week."
              : "El miércoles hay una clase, una pausa para comer y una cita médica. Activa «Solo horas ocupadas» para conservar las horas y ocultar los títulos y lugares de toda la semana."}
          </p>
          <p>
            {en
              ? "In LockIn, I also made it possible to hide details from Android Quick Settings. That matters when I put my phone on a shared table."
              : "En LockIn también incorporé un modo discreto en los ajustes rápidos de Android. Así puedo ocultar los detalles al dejar el móvil sobre una mesa compartida."}
          </p>
          <Link className="arrow-link" href={route(locale, "/#lock-in")}>
            {en ? "Compare all six layouts" : "Comparar los seis diseños"}{" "}
            <span aria-hidden="true">→</span>
          </Link>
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
