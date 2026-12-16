import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const links = [
  ["services", "Services"], ["blog", "Work"], ["about", "Approach"], ["experience", "Experience"], ["feedback", "Feedback"],
];

export function Brand({ onClick }) {
  return <a className="brand" href="#home" onClick={onClick} aria-label="Sandeep Sharma, back to home"><img src={`${import.meta.env.BASE_URL}mark.svg`} alt="" width="36" height="36" /><span>Sandeep Sharma<small>Independent developer</small></span></a>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const trigger = useRef(null);
  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-18% 0px -81% 0px" });
    sections.forEach((section) => observer.observe(section));
    const desktop = window.matchMedia("(min-width: 761px)");
    function close() { setOpen(false); }
    desktop.addEventListener("change", close);
    window.addEventListener("hashchange", close);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", close);
      window.removeEventListener("hashchange", close);
    };
  }, []);

  function onKeyDown(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      trigger.current.focus();
    }
  }
  return (
    <header className="header" onKeyDown={onKeyDown} onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap header-inner">
        <Brand onClick={() => setOpen(false)} />
        <button className="menu-toggle" ref={trigger} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="navigation" type="button" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
        <nav id="navigation" aria-label="Main navigation" className={`nav${open ? " is-open" : ""}`}>
          {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="talk-link" href="#contactus" onClick={() => setOpen(false)}>Let's talk <Icon name="diagonal" size={15} /></a>
        </div>
      </div>
    </header>
  );
}
