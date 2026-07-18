import { FaHeart, FaLeaf, FaShieldAlt, FaUsers } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Newsletter from "../components/home/Newsletter";
import aboutImg from "../assets/about.jpg";
import "./About.css";

const values = [
  { icon: FaHeart, titleKey: "about.value1Title", textKey: "about.value1Text" },
  { icon: FaShieldAlt, titleKey: "about.value2Title", textKey: "about.value2Text" },
  { icon: FaLeaf, titleKey: "about.value3Title", textKey: "about.value3Text" },
  { icon: FaUsers, titleKey: "about.value4Title", textKey: "about.value4Text" },
];

function About() {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container about-hero-inner">
          <span className="eyebrow">{t("about.heroEyebrow")}</span>
          <h1>{t("about.heroTitle")}</h1>
          <p>{t("about.heroText")}</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <img
            src={aboutImg}
            alt={t("about.storyImageAlt")}
          />
          <div>
            <span className="eyebrow">{t("about.storyEyebrow")}</span>
            <h2>{t("about.storyTitle")}</h2>
            <p>{t("about.storyP1")}</p>
            <p>{t("about.storyP2")}</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-white)" }}>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t("about.valuesEyebrow")}</span>
            <h2>{t("about.valuesTitle")}</h2>
          </div>
          <div className="values-grid">
            {values.map(({ icon: Icon, titleKey, textKey }) => (
              <div className="value-card" key={titleKey}>
                <span className="value-card-icon">
                  <Icon />
                </span>
                <h3>{t(titleKey)}</h3>
                <p>{t(textKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

export default About;
