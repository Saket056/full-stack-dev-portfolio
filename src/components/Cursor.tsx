import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const isTouchOrSmall =
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth <= 1024;
    if (isTouchOrSmall) return;

    let hover = false;
    let rafId = 0;
    const cursor = cursorRef.current;
    if (!cursor) return;

    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const setX = gsap.quickSetter(cursor, "x", "px");
    const setY = gsap.quickSetter(cursor, "y", "px");

    const loop = () => {
      if (!hover) {
        const dx = mousePos.x - cursorPos.x;
        const dy = mousePos.y - cursorPos.y;
        cursorPos.x += dx / 6;
        cursorPos.y += dy / 6;
        setX(cursorPos.x);
        setY(cursorPos.y);
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
          rafId = requestAnimationFrame(loop);
          return;
        }
      }
      rafId = 0;
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      if (!rafId && !hover) {
        rafId = requestAnimationFrame(loop);
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });

    const cleanups: Array<() => void> = [];
    document.querySelectorAll("[data-cursor]").forEach((item) => {
      const element = item as HTMLElement;
      const onMouseOver = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();

        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          hover = true;
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      };
      const onMouseOut = () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
        if (!rafId) {
          rafId = requestAnimationFrame(loop);
        }
      };
      element.addEventListener("mouseover", onMouseOver);
      element.addEventListener("mouseout", onMouseOut);
      cleanups.push(() => {
        element.removeEventListener("mouseover", onMouseOver);
        element.removeEventListener("mouseout", onMouseOut);
      });
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
