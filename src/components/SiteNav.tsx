"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
const tabs = [["/", "Overview"], ["/calculator", "Calculator"], ["/compare", "Compare"], ["/lenders", "Lenders"], ["/rate-changes", "Rate changes"], ["/methodology", "Methodology"]];
export function SiteNav(){
 const [menu,setMenu]=useState(false);
 const path=usePathname();
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="pytop" onKeyDown={e=>{if(e.key==="Escape")setMenu(false)}}><div className="pyrow"><a className="pymtw-brand" href="https://pymtw.com/" aria-label="PYMTW home — Put Your Money to Work"><Image unoptimized className="pymtw-brand-icon" src="/assets/brand/pymtw-icon.svg" width="36" height="36" alt="" aria-hidden="true"/>Put Your Money to Work</a>
<a className="my-mobile" href="https://app.pymtw.com/my/" aria-label="My Account"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a8 7 0 0 1 16 0v1"/></svg>My Account</a><button className="pymenu ready" onClick={()=>setMenu(!menu)} type="button" aria-controls="py-links" aria-expanded={menu}>Menu</button>
<nav className="pylinks" id="py-links" aria-label="Main navigation">
<a href="https://pymtw.com/tools/">Money Tools</a>
<a href="https://pymtw.com/bitcoin/">Bitcoin</a>
<a href="https://app.pymtw.com/tools/family-binder/">Family Binder</a>
<a href="https://pymtw.com/brief/">Daily Brief</a>
<a href="https://pymtw.com/business/">For Business</a>
<a href="https://pymtw.com/#newsletters">Newsletter</a>
<a className="pyextra" href="https://pymtw.com/about.html">About Frank</a>
<a className="my-pymtw" id="resume" href="https://app.pymtw.com/my/" aria-label="My Account"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a8 7 0 0 1 16 0v1"/></svg>My Account</a>
<a className="pycontact" href="https://pymtw.com/programs.html">Work with Frank</a>
</nav></div></header>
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
