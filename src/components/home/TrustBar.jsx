import { FaTruck, FaShieldAlt, FaHeadset, FaLeaf } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "./TrustBar.css";

const items = [
  { icon: FaTruck, titleKey: "trustBar.shippingTitle", textKey: "trustBar.shippingText" },
  { icon: FaShieldAlt, titleKey: "trustBar.paymentTitle", textKey: "trustBar.paymentText" },
  { icon: FaHeadset, titleKey: "trustBar.supportTitle", textKey: "trustBar.supportText" },
  { icon: FaLeaf, titleKey: "trustBar.certifiedTitle", textKey: "trustBar.certifiedText" },
];

function TrustBar() {
  const { t } = useTranslation();

  return (
    <section className="trust-bar">
      <div className="container trust-bar-grid">
        {items.map(({ icon: Icon, titleKey, textKey }) => (
          <div className="trust-item" key={titleKey}>
            <span className="trust-item-icon">
              <Icon />
            </span>
            <div>
              <h4>{t(titleKey)}</h4>
              <p>{t(textKey)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustBar;
