"use client";

import { useEffect, useRef, useState } from "react";
import { DIAL, MENU } from "@/lib/desk";
import type { AppId } from "@/lib/desk";

interface Props {
  app: AppId;
  shots: number;
  clock: string;
  onOpen: (app: AppId) => void;
  onShoot: () => void;
}

export default function Nav({ app, shots, clock, onOpen, onShoot }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let startY = -1;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (event.clientY <= 64) setMenuOpen(true);
      else if (event.clientY > 80) setMenuOpen(false);
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !event.relatedTarget) setMenuOpen(false);
    };
    const start = (event: TouchEvent) => { startY = event.touches[0]?.clientY ?? -1; };
    const end = (event: TouchEvent) => {
      const endY = event.changedTouches[0]?.clientY ?? startY;
      if (startY >= 0 && startY < 48 && startY - endY > 12) {
        setMenuOpen(true);
        if (hideTimer.current) clearTimeout(hideTimer.current);
        hideTimer.current = setTimeout(() => setMenuOpen(false), 5000);
      }
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const openPage = (page: AppId) => {
    onOpen(page);
    setMenuOpen(false);
  };

  const revealTouchMenu = () => {
    setMenuOpen(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setMenuOpen(false), 5000);
  };

  return (
    <>
      <div className="taskbar-zone" data-open={menuOpen}
        onKeyDown={(event) => { if (event.key === "Escape") setMenuOpen(false); }}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }}>
        <button className="taskbar-trigger" aria-label="Show desktop menu" aria-expanded={menuOpen}
          onFocus={() => setMenuOpen(true)} onClick={revealTouchMenu} />
        <div className="mbar">
          <button className="mi desk-menu" onClick={() => openPage("about")}>▲ DESK</button>
          {MENU.map((item) => (
            <button key={item.app} className="mi" disabled={item.app === "music" || item.app === "resume"}
              title={item.app === "music" || item.app === "resume" ? "Coming soon" : undefined}
              onClick={() => openPage(item.app)}>{item.label}</button>
          ))}
          <span className="menu-clock" suppressHydrationWarning>{clock}</span>
        </div>
      </div>
      <header className="plate">
        <div className="pin">
          <div className="dial" aria-hidden="true" style={{ transform: `rotate(${DIAL[app] * 60}deg)` }}>
            <i /><b />
          </div>
          <a className="repo-link" href="https://github.com/lindaeq/retro-web" target="_blank" rel="noopener noreferrer">
           view website repo ↗
          </a>
          <div className="frame-count">FRAME {String((shots % 36) + 1).padStart(2, "0")}/36</div>
          <button className="shut" onClick={onShoot} aria-label="Shutter" />
        </div>
      </header>
    </>
  );
}
