import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother | undefined;

const Navbar = () => {
  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.5,
        speed: 1.5,
        effects: true,
        autoResize: true,
        ignoreMobileResize: true,
      });

      smoother.scrollTop(0);
      smoother.paused(false);

      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          ScrollSmoother.refresh(true);
        }, 150);
      };
      window.addEventListener("resize", onResize);

      return () => {
        clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
        smoother?.kill();
        smoother = undefined;
      };
    });

    const links = document.querySelectorAll(".header ul a");
    const cleanups: Array<() => void> = [];
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const onClick = (e: Event) => {
        const section = element.getAttribute("data-href");
        if (!section) return;
        if (window.innerWidth > 1024 && smoother) {
          e.preventDefault();
          smoother.scrollTo(section, true, "top top");
        } else {
          const target = document.querySelector(section);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      };
      element.addEventListener("click", onClick);
      cleanups.push(() => element.removeEventListener("click", onClick));
    });

    return () => {
      mm.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <img
            src="/images/logo.jpg"
            alt="Saket Pandey Logo"
            className="navbar-logo"
          />
        </a>
        <a
          href="mailto:pandeysaket306@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          pandeysaket306@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
          <li>
            <a
              className="navbar-resume"
              href="/Saket-Pandey-Resume.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
            >
              MY RESUME
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
