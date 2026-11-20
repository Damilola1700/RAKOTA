
import { useEffect, useRef } from "react";
import { animate } from "animejs";

function ShineSweep({
  children,
  className = "",
  color = "rgba(255, 255, 255, 0.95)",
  interval = 2800,
  duration = 1100,
  trigger = "view",
}) {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;

    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const FROM = "120% 0%";
    const TO = "-20% 0%";

    // Preserve the original text colour
    el.style.backgroundColor = getComputedStyle(el).color;

    // Add the moving light effect
    el.style.backgroundImage = `linear-gradient(
      110deg,
      transparent 40%,
      ${color} 50%,
      transparent 60%
    )`;

    el.classList.add("shn");

    let busy = false;
    let timer;
    let timeout;

    // Run the shine animation
    function shine() {
      if (busy) return;

      busy = true;

      animate(el, {
        backgroundPosition: [FROM, TO],
        duration: duration,
        ease: "inOutSine",
        onComplete: () => {
          busy = false;
        },
      });
    }

    // Shine when the user hovers over the text
    if (trigger === "hover") {
      el.addEventListener("pointerenter", shine);

      return () => {
        el.removeEventListener("pointerenter", shine);
      };
    }

    // Shine only when the text is visible on screen
    const observer = new IntersectionObserver(
      (entries) => {
        clearInterval(timer);
        clearTimeout(timeout);

        if (!entries[0].isIntersecting) return;

        timeout = setTimeout(shine, 400);

        timer = setInterval(shine, interval);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    // Clean up when component unmounts
    return () => {
      observer.disconnect();
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, [color, interval, duration, trigger]);

  return (
    <>
      <style>
        {`
          .shn {
            background-repeat: no-repeat;
            background-size: 200% 100%;
            background-position: 120% 0%;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            -webkit-box-decoration-break: clone;
            box-decoration-break: clone;
          }
        `}
      </style>

      <span ref={textRef} className={className}>
        {children}
      </span>
    </>
  );
}

export default ShineSweep;
