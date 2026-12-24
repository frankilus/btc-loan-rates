"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useRef, useState} from "react";
const tabs = [["/", "Overview"], ["/calculator", "Calculator"], ["/compare", "Compare"], ["/lenders", "Lenders"], ["/rate-changes", "Rate changes"], ["/methodology", "Methodology"]];

function GlobalNavigation() {
  const [panel, setPanel] = useState<"menu" | "more" | null>(null);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!panel) return;
    const area = panel === "more" ? more.current?.parentElement : header.current;
    const trigger = panel === "more" ? more.current : menu.current;
    const close = () => setPanel(null);
    const outside = (event: Event) => {
      if (event.target instanceof Node && !area?.contains(event.target)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      trigger?.focus();
    };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) close(); };
    const narrow = window.matchMedia("(max-width:895px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    narrow.addEventListener("change", close);
    window.addEventListener("pageshow", restore);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      narrow.removeEventListener("change", close);
      window.removeEventListener("pageshow", restore);
    };
  }, [panel]);

  return (
    <header className="pytop" ref={header}>
      <div className={panel === "menu" ? "brand-line open" : "brand-line"}>
        <a className="brand-name" href="https://pymtw.com/" aria-label="Put Your Money to Work home">
          <Image unoptimized src="/assets/brand/pymtw-icon.svg" width={36} height={36} alt="" />
          <span>Put Your <span>Money to Work</span></span>
        </a>
        <a className="brand-dashboard my-mobile" href="https://app.pymtw.com/dashboard/">My Dashboard</a>
        <button
          ref={menu} className="show-menu pymenu" type="button" aria-label="Menu"
          aria-controls="py-links" aria-expanded={panel === "menu"}
          onClick={e => {
            if (panel === "menu") return setPanel(null);
            setPanel("menu");
            if (!e.detail) requestAnimationFrame(() => first.current?.focus());
          }}>
          <span>Menu</span><i aria-hidden="true" />
        </button>
        <nav className="pylinks" id="py-links" aria-label="Main navigation">
          <a ref={first} href="https://pymtw.com/tools/">Money Tools</a>
          <a href="https://pymtw.com/build-wealth/">Build Wealth</a>
          <a href="https://pymtw.com/bitcoin/">Bitcoin</a>
          <div className="more-wrap">
            <button
              ref={more} type="button" className="show-more" aria-expanded={panel === "more"}
              aria-controls="more-links" onClick={() => setPanel(panel === "more" ? null : "more")}>
              More <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
            </button>
            <div id="more-links">
              <a href="https://app.pymtw.com/tools/family-binder/">Family Binder</a>
              <a href="https://pymtw.com/brief/">Daily Brief</a>
              <a href="https://pymtw.com/#newsletters">Newsletter</a>
              <a href="https://pymtw.com/business/">For Business</a>
              <a href="https://pymtw.com/about.html">About Frank</a>
            </div>
          </div>
          <a href="https://app.pymtw.com/dashboard/" className="brand-dashboard plan-return">My Dashboard</a>
        </nav>
      </div>
    </header>
  );
}


export function SiteNav(){
 const path=usePathname();
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <GlobalNavigation />
 <div className="tool-strip">
 <nav aria-label="BTC Loan Rates">
 <Link className="tool-name" href="/" aria-current={path==="/"? "page":undefined}>BTC Loan Rates</Link>
 <div className="tool-tabs">{tabs.map(([href,label])=><Link key={href} href={href} aria-current={path===href || (href!=="/" && path.startsWith(href+"/"))?"page":undefined}>{label}</Link>)}
 <details className="tool-more" key={path}
  onBlur={e=>{if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false}}
  onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus()}}}>
  <summary>More</summary>
  <div>{tabs.filter((_,i)=>i!==1 && i!==2).map(([href,label])=>
   <Link key={href} href={href} aria-current={path===href?"page":undefined} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>{label}</Link>
  )}</div>
 </details></div>
 </nav></div>
 </>;
}
