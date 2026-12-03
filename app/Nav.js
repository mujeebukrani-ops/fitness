"use client";
import { useState } from "react";
import { Search, ArrowRight, ChevronDown, Activity, Menu, X } from "lucide-react";

const links = ["Programs", "Trainers", "About", "Blog", "Contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav wrap">
      <a href="#" className="logo"><Activity size={40} strokeWidth={3} /><span>Daily Pulse<br /><em>Fitness</em></span></a>
      <nav id="menu" aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <a href="#" className="pill">Home</a>
        {links.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}{n === "Programs" && <ChevronDown size={14} />}</a>)}
      </nav>
      <div className="nav-end">
        <button aria-label="Search" className="icon-btn"><Search size={20} /></button>
        <a href="#contact" className="btn btn-sm">Join Now <ArrowRight size={14} /></a>
        <button className="menu-btn icon-btn" aria-label="Toggle menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}
