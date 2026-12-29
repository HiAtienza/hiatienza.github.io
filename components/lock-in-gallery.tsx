"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/site-data";

const looks = [
  {
    key: "week",
    en: [
      "Week",
      "I kept the week in view above Wednesday’s agenda so I could spot a gap between classes."
    ],
    es: [
      "Semana",
      "Dejé la semana a la vista sobre la agenda del miércoles para localizar los huecos entre clases."
    ]
  },
  {
    key: "next",
    en: [
      "Next up",
      "On the way to class, I need just two details. Field methods starts at 10:30 in Studio 3."
    ],
    es: [
      "Próxima",
      "De camino a clase me bastan dos datos. Métodos de campo empieza a las 10:30 en el Taller 3."
    ]
  },
  {
    key: "student",
    en: [
      "Student",
      "I gave each day a row so I could compare the two Tuesday classes side by side."
    ],
    es: [
      "Estudiante",
      "Dediqué una fila a cada día para poder comparar las dos clases del martes en paralelo."
    ]
  },
  {
    key: "month",
    en: ["Month", "I highlighted the 25th in the grid and put the event count just below it."],
    es: ["Mes", "Resalté el día 25 en el calendario y coloqué el número de citas justo debajo."]
  },
  {
    key: "agenda",
    en: ["Agenda", "Two columns leave room for the time, title and location of each appointment."],
    es: ["Agenda", "Con dos columnas hay espacio para la hora, el título y el lugar de cada cita."]
  },
  {
    key: "focus",
    en: [
      "Focus",
      "I removed the week grid to give each of today’s three work sessions its own line."
    ],
    es: [
      "Enfoque",
      "Quité la cuadrícula semanal para dedicar una fila a cada una de las tres sesiones del día."
    ]
  }
] as const;

export function LockInGallery({ locale }: { locale: Locale }) {
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const id = useId();
  const en = locale === "en";
  const look = looks[index];
  const [name, description] = look[locale];
  const image = "/lockin/assets/" + locale + "/" + look.key;

  function move(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const keys: Record<string, number> = {
      ArrowUp: (current + looks.length - 1) % looks.length,
      ArrowDown: (current + 1) % looks.length,
      Home: 0,
      End: looks.length - 1
    };
    const next = keys[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    setIndex(next);
    controls.current[next]?.focus();
  }

  return (
    <figure className="lock-looks">
      <div className="look-stage">
        <Image
          className="look-art"
          src={"/lockin/assets/looks/" + look.key + "-scene.webp"}
          fill
          alt=""
        />
        <a className="look-phone" href={image + ".webp"} aria-describedby={id}>
          <Image
            key={look.key}
            src={image + "-preview.webp"}
            alt={(en ? "Open full Android capture · " : "Ampliar captura de Android · ") + name}
            width={480}
            height={1078}
          />
        </a>
        <div
          className="look-picker"
          role="group"
          aria-label={en ? "Compare lock screen layouts" : "Comparar diseños de bloqueo"}
        >
          {looks.map((item, position) => (
            <button
              type="button"
              key={item.key}
              ref={(element) => {
                controls.current[position] = element;
              }}
              onClick={() => setIndex(position)}
              onKeyDown={(event) => move(event, position)}
              aria-pressed={position === index}
              aria-controls={id}
            >
              <Image
                src={"/lockin/assets/looks/" + item.key + "-tile.webp"}
                width={32}
                height={32}
                alt=""
              />
              {item[locale][0]}
            </button>
          ))}
        </div>
      </div>
      <figcaption id={id} aria-live="polite" aria-atomic="true">
        <strong>{name}</strong> {description}
      </figcaption>
    </figure>
  );
}
