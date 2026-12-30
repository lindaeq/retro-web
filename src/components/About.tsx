import { LINKS, IMG } from "@/lib/desk";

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
        <div className="about-sub">CS @ UNIVERSITY OF WATERLOO<span className="about-caret" aria-hidden="true" /></div>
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
