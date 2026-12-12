import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-mark"><Sparkles size={19} /></div>
        <span>dia<span className="brand-accent">+</span></span>
      </div>
      <span className="header-tag">MINHA ROTINA</span>
    </header>
  );
}
