import { LINKS, IMG } from "@/lib/desk";

function WaterlooShield() {
  return (
    <svg className="waterloo-shield" viewBox="0 0 24 30" aria-hidden="true">
      <path d="M1 1h22v14c0 7-5 12-11 14C6 27 1 22 1 15Z" fill="#ffd54f" stroke="#2b1a14" strokeWidth="2" />
      <path d="m2 18 10-8 10 8v4l-10-8-10 8Zm3 6 7-6 7 6-3 3-4-4-4 4Z" fill="#2b1a14" />
      <path d="M4 5h4v3H4zm6 0h4v3h-4zm6 0h4v3h-4z" fill="#bd2633" />
    </svg>
  );
}

function LinerNotes() {
  return (
    <aside className="liner">
      <div className="lab">LINER NOTES</div>
      {/* keep the portrait inside the screen */}
      <div className="liner-photo" style={{ backgroundImage: `url(${IMG("about-photo.png")})` }} role="img" aria-label="Portrait of Linda" />
      <div className="liner-name">linda</div>
      <div className="lab liner-location">OTTAWA / WATERLOO, ON</div>
      <div className="liner-barcode" aria-hidden="true" />
    </aside>
  );
}

export default function About() {
  return (
    <div className="fc about-screen">
      <div className="about-copy">
        <h1 className="about-name">LINDA QI</h1>
        <div className="about-sub">CS @ <WaterlooShield /> UNIVERSITY OF WATERLOO<span className="about-caret" aria-hidden="true" /></div>
        <section className="hw">
          <div className="htb">
            <i className="hello-icon" />
            <span className="lab">HELLO.EXE</span>
          </div>
          <div className="hello-body">
            <div className="hello-title">SAY HELLO</div>
            <div className="hello-caption">[ CONNECT &amp; CHAT WITH ME ANYTIME! ]</div>
            <div className="hello-links">
              {LINKS.map((link) => (
                <div className="hello-row" key={link.label}>
                  <span className="lab">{link.label}</span>
                  <a href={link.label === "EMAIL" ? "mailto:linda.qi@uwaterloo.ca" : link.href}
                    target={link.label === "EMAIL" ? undefined : "_blank"} rel="noopener noreferrer">
                    {link.value}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <LinerNotes />
    </div>
  );
}
