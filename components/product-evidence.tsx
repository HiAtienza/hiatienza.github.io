import type { Locale } from "@/lib/site-data";
import type { MobileProjectSlug } from "@/lib/mobile-products";

export function ProductEvidence({
  product,
  locale
}: {
  product: MobileProjectSlug;
  locale: Locale;
}) {
  const en = locale === "en";
  const lock = product === "lock-in";
  const items = lock
    ? [
        [
          "0.1.12",
          en ? "Android development build" : "Versión de desarrollo para Android",
          en ? "Build 14 · 26 Dec 2026" : "Compilación 14 · 26 dic 2026"
        ],
        [
          "6",
          en ? "Lock screen layouts" : "Diseños de bloqueo",
          en ? "Preview in English, Spanish and Chinese" : "Vistas en inglés, español y chino"
        ],
        [
          "4",
          en ? "Android widgets" : "Widgets de Android",
          en ? "Availability varies by device" : "Disponibilidad según el dispositivo"
        ]
      ]
    : [
        [
          "1.4.0",
          en ? "Installed from internal Play testing" : "Instalada desde pruebas internas de Play",
          en
            ? "Code 9 · OnePlus installation receipt"
            : "Código 9 · recibo de instalación en OnePlus"
        ],
        [
          "126",
          en ? "Documented unit tests" : "Pruebas unitarias documentadas",
          en
            ? "Oct 2026 QA · plus seven browser flows"
            : "QA de oct 2026 · siete flujos de navegador"
        ],
        [
          "Android",
          en ? "Isolated physical QA" : "QA físico con datos aislados",
          en
            ? "Routines, backup recovery and rest alerts"
            : "Rutinas, restauración y alertas de descanso"
        ]
      ];
  return (
    <section
      className="product-evidence"
      aria-label={en ? "Documented delivery and validation" : "Entrega y validación documentadas"}
    >
      <div className="page-wrap">
        <p className="eyebrow">
          {lock
            ? en
              ? "Inside the current design"
              : "El diseño actual"
            : en
              ? "Built, checked, delivered to testers"
              : "Implementado, comprobado y entregado a testers"}
        </p>
        <dl className="product-evidence-grid">
          {items.map(([value, label, detail]) => (
            <div key={value}>
              <dt>
                {label}
                <span>{detail}</span>
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="product-evidence-note">
          {lock
            ? en
              ? "The current layouts use sample schedules on an Android emulator. The OnePlus captures below document an earlier build. Google Play testers may have a different version."
              : "Los diseños actuales muestran horarios de ejemplo en un emulador de Android. Las capturas de OnePlus documentan una versión anterior. La versión de pruebas de Google Play puede variar."
            : en
              ? "October 2026 release / QA records. Play bundle and validated assets were compared. These checks describe implementation and delivery; they are not adoption or fitness results."
              : "Registros de release y QA de octubre de 2026. Se compararon el bundle de Play y los assets validados. Estas comprobaciones acreditan implementación y entrega; no son cifras de adopción ni resultados deportivos."}
        </p>
      </div>
    </section>
  );
}
