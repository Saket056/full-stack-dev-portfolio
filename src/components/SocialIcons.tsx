import {
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const isTouchOrSmall =
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 900;
    if (isTouchOrSmall) return;

    const social = document.getElementById("social");
    if (!social) return;

    const cleanups: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      let rafId = 0;
      let mouseX = elem.offsetWidth / 2;
      let mouseY = elem.offsetHeight / 2;
      let currentX = mouseX;
      let currentY = mouseY;

      const updatePosition = () => {
        const dx = mouseX - currentX;
        const dy = mouseY - currentY;
        currentX += dx * 0.15;
        currentY += dy * 0.15;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
          rafId = requestAnimationFrame(updatePosition);
        } else {
          rafId = 0;
        }
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        if (!rafId) {
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      const onMouseLeave = () => {
        mouseX = elem.offsetWidth / 2;
        mouseY = elem.offsetHeight / 2;
        if (!rafId) {
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      elem.addEventListener("mousemove", onMouseMove, { passive: true });
      elem.addEventListener("mouseleave", onMouseLeave);

      cleanups.push(() => {
        if (rafId) cancelAnimationFrame(rafId);
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="https://github.com/Saket056" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/saket-pandey-1b06a3315"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://saketpandeyprofile.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            <FaGlobe />
          </a>
        </span>
        <span>
          <a href="mailto:pandeysaket306@gmail.com">
            <FaEnvelope />
          </a>
        </span>
      </div>
      <a className="resume-button" href="#contact">
        <HoverLinks text="CONTACT" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
