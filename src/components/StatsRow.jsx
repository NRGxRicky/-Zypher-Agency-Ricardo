import React, { useEffect, useState, useRef } from "react";

function OdometerDigit({ char }) {
  const [active, setActive] = useState(false);
  const isDigit = /^[0-9]$/.test(char);

  useEffect(() => {
    // Delay slightly to trigger the slide animation
    const timer = setTimeout(() => {
      setActive(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  if (!isDigit) {
    return <span className="odo-symbol">{char}</span>;
  }

  const digitValue = parseInt(char, 10);
  const translateY = active ? `${-digitValue * 10}%` : "0%";

  return (
    <span className="odo-character" style={{ display: "inline-block", height: "1em", overflow: "hidden" }}>
      <span
        className="odo-track"
        style={{
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${translateY})`,
          transition: "transform 2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} style={{ height: "1em", lineHeight: "1em" }}>
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

function Odometer({ value }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const chars = value.split("");

  return (
    <span
      ref={ref}
      className="odo-root font-medium tracking-tight"
      style={{
        display: "inline-flex",
        overflow: "hidden",
        position: "relative",
        height: "1em",
        fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
        lineHeight: "1em",
      }}
    >
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="odo-characters" style={{ display: "flex" }}>
        {isVisible && chars.map((c, i) => <OdometerDigit key={i} char={c} />)}
      </span>
    </span>
  );
}

export default function StatsRow({ items }) {
  return (
    <section className="px-6 py-16 bg-background">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center text-center">
            <Odometer value={item.value} />
            <div className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export { Odometer };
