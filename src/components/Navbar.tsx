import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    let links = document.querySelectorAll(".header ul a");
    const listeners: Array<{
      element: HTMLAnchorElement;
      handler: (e: Event) => void;
    }> = [];

    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      const handler = (e: Event) => {
        const evt = e as MouseEvent;
        evt.preventDefault();
        let anchor = evt.currentTarget as HTMLAnchorElement;
        let section = anchor.getAttribute("data-href");
        if (!section) return;
        const target = document.querySelector(section) as HTMLElement | null;
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      listeners.push({ element, handler });
      element.addEventListener("click", handler);
    });

    return () => {
      listeners.forEach(({ element, handler }) => {
        element.removeEventListener("click", handler);
      });
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          MP
        </a>
        <a
          href="mailto:mayankprajapati999@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          mayankprajapati999@gmail.com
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
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
