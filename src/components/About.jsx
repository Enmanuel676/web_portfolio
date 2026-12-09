import personPhoto from "../assets/images/img-02.webp";
import { useLanguage } from "../i18n/languageContext.js";
import Reveal from "./Reveal.jsx";

const stack = [
  "Express.js 101",
  "Node.js",
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "APIs",
  "Git",
];

const About = () => {
    const { t } = useLanguage();

  return (
    <section id="about" className="section section-gap">
      <header className="section-header">
        <div className="section-title-row">
          <span className="tag">{t.about.tag}</span>
          <span className="line"></span>
        </div>
        <h2 className="h2">{t.about.title}</h2>
      </header>

      <Reveal variant="slide-right">
      <div className="grid-2">
        <article className="card card-pad">
          <h3 className="h3 h3-about">{t.about.whoTitle}</h3>
          <img
            src={personPhoto}
            alt={t.about.photoAlt}
            className="card card-photo"
          />
          <p className="text muted">{t.about.p1}</p>
          <p className="text muted">{t.about.p2}</p>
          <p className="text muted">
            <span className="chip">{t.about.goals}</span>
          </p>
        </article>

        <div className="about-side">
          <article className="card card-pad">
            <div className="kicker muted">{t.header.statusKicker}</div>
            <h2 className="h2">{t.header.statusTitle}</h2>
            <p className="text muted">{t.header.statusText}</p>

            <div className="stack">
              <div className="kicker muted">{t.header.stackKicker}</div>
              <div className="chips">
                {stack.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
          <article className="card card-pad card-pad-loking-for">
            <h3 className="h3">{t.about.lookingTitle}</h3>
            <ul className="list muted">
              {t.about.looking.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="divider-top">
              <a
                className="btn btn-ghost"
                target="_blank"
                rel="noreferrer"
                href="mailto:enmanuel676hd@gmail.com"
              >
                ✉ enmanuel676hd@gmail.com
              </a>
            </div>
          </article>
        </div>
      </div>
      </Reveal>
    </section>
  );
};

export default About;
