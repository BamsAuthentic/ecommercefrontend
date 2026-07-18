import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Hero from "../components/home/Hero";
import TrustBar from "../components/home/TrustBar";
import CategoryCard from "../components/home/CategoryCard";
import Newsletter from "../components/home/Newsletter";
import ProductCard from "../components/product/ProductCard";
import { categories } from "../data/products";
import { fetchProducts } from "../api/productService";
import promoImg from "../assets/promo.jpg";
import "./Home.css";

function Home() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then(({ products }) => setProducts(products))
      .catch(() => setProducts([]));
  }, []);

  const featured = products.filter((p) => p.badge).slice(0, 8);
  const bestSellers = products.filter((p) => p.rating >= 4.7).slice(0, 4);

  return (
    <>
      <Hero />
      <TrustBar />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t("home.categoriesEyebrow")}</span>
            <h2>{t("home.categoriesTitle")}</h2>
            <p>{t("home.categoriesText")}</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section promo-banner">
        <div className="container promo-banner-inner">
          <div>
            <span className="eyebrow" style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}>
              {t("home.promoEyebrow")}
            </span>
            <h2>{t("home.promoTitle")}</h2>
            <p>{t("home.promoText")}</p>
            <Link to="/boutique?categorie=puericulture" className="btn btn-accent">
              {t("home.promoCta")}
            </Link>
          </div>
          <img
            src={promoImg}
            alt={t("home.promoImageAlt")}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t("home.selectionEyebrow")}</span>
            <h2>{t("home.selectionTitle")}</h2>
            <p>{t("home.selectionText")}</p>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 40 }}>
            <Link to="/boutique" className="btn btn-outline">
              {t("home.viewAllShop")}
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-white)" }}>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t("home.bestEyebrow")}</span>
            <h2>{t("home.bestTitle")}</h2>
            <p>{t("home.bestText")}</p>
          </div>
          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

export default Home;
