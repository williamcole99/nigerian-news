"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { CarouselItem } from "@/types/home";
import s from "./QuoteCarousel.module.css";

// Swipeable row of quote and fact cards. Phones get dots under it, wider screens get arrows.
export default function QuoteCarousel({ id, title, items }: { id: string; title: string; items: CarouselItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Light up the dot of the card closest to the middle of the track while it scrolls.
  useEffect(() => {
    const tr = trackRef.current;
    if (!tr) return;
    let raf = 0;
    const calc = () => {
      const center = tr.scrollLeft + tr.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(tr.children).forEach((el, i) => {
        const card = el as HTMLElement;
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - tr.offsetLeft - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    tr.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      tr.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  function step(dir: number) {
    const tr = trackRef.current;
    const first = tr?.children[0] as HTMLElement | undefined;
    if (tr && first) tr.scrollBy({ left: (first.offsetWidth + 14) * dir, behavior: "smooth" });
  }

  function goTo(i: number) {
    trackRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  const arrows = (
    <div className={s.arrows}>
      <button type="button" onClick={() => step(-1)} aria-label="Previous" data-ph-capture-attribute-name="carousel_prev">
        &#8592;
      </button>
      <button type="button" onClick={() => step(1)} aria-label="Next" data-ph-capture-attribute-name="carousel_next">
        &#8594;
      </button>
    </div>
  );

  return (
    <section className={s.cards} id={id}>
      <Container size="wide">
        <SectionHeading title={title} actions={arrows} />

        <div className={s.track} ref={trackRef}>
          {items.map((item, i) =>
            item.kind === "quote" ? (
              <article key={i} className={`${s.card} ${s.q}`}>
                <blockquote>{item.text}</blockquote>
                <cite>
                  <b>{item.who}</b>
                  {item.source}
                </cite>
              </article>
            ) : (
              <article key={i} className={`${s.card} ${s.a} ${item.dark ? s.dk : ""}`}>
                <div className={s.big}>{item.big}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ),
          )}
        </div>

        <div className={s.dots}>
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to item ${i + 1} of ${items.length}`}
              aria-current={i === active ? "true" : "false"}
              data-ph-capture-attribute-name={`carousel_dot_${i + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
