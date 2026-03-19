import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface AnimElement extends HTMLElement {
  anim?: gsap.core.Tween;
}

gsap.registerPlugin(ScrollTrigger);

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;

  const paras: NodeListOf<AnimElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<AnimElement> = document.querySelectorAll(".title");
  const triggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const toggleActions = "play pause resume reverse";

  paras.forEach((para) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
    }

    para.anim = gsap.fromTo(
      para,
      { autoAlpha: 0, y: 60, filter: "blur(4px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions,
          start: triggerStart,
        },
      }
    );
  });

  titles.forEach((title) => {
    if (title.anim) {
      title.anim.progress(1).kill();
    }

    title.anim = gsap.fromTo(
      title,
      { autoAlpha: 0, y: 60, rotate: 4 },
      {
        autoAlpha: 1,
        y: 0,
        rotate: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions,
          start: triggerStart,
        },
      }
    );
  });
}
