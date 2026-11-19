import { useEffect, useRef, useState } from "react";

// Envuelve el contenido de una sección y lo anima la primera vez que entra
// en el viewport. Cada sección usa una `variant` distinta:
// rise | slide-right | zoom | slide-left | blur
function Reveal({ variant = "rise", delay = 0, className = "", children }) {
  const ref = useRef(null);
  // Sin IntersectionObserver (navegadores muy viejos) se muestra directo.
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant}${
        visible ? " is-visible" : ""
      }${className ? ` ${className}` : ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export default Reveal;
