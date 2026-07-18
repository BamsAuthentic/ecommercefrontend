import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaFilter } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/product/ProductCard";
import { categories } from "../data/products";
import { fetchProducts } from "../api/productService";
import { formatPrice } from "../utils/formatPrice";
import "./Shop.css";

const MAX_PRICE = 230000;

const sortOptions = [
  { value: "popular", labelKey: "shop.sortPopular" },
  { value: "price-asc", labelKey: "shop.sortPriceAsc" },
  { value: "price-desc", labelKey: "shop.sortPriceDesc" },
  { value: "rating", labelKey: "shop.sortRating" },
];

function Shop() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("categorie") || "";
  const urlSearch = searchParams.get("search") || "";
  const [search, setSearch] = useState(urlSearch);
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    fetchProducts()
      .then(({ products }) => setProducts(products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const toggleCategory = (id) => {
    if (activeCategory === id) {
      searchParams.delete("categorie");
    } else {
      searchParams.set("categorie", id);
    }
    setSearchParams(searchParams);
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);

    if (activeCategory) {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }, [products, activeCategory, search, sort, maxPrice]);

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container shop-header-inner">
          <div>
            <span className="eyebrow">{t("shop.eyebrow")}</span>
            <h1>{t("shop.title")}</h1>
          </div>
          <p>{t("shop.resultsFound", { count: filtered.length })}</p>
        </div>
      </div>

      <div className="container shop-layout">
        <aside className="shop-sidebar">
          <h3>
            <FaFilter /> {t("shop.filters")}
          </h3>

          <div className="filter-block">
            <h4>{t("shop.categoriesTitle")}</h4>
            <ul>
              <li>
                <button
                  className={activeCategory === "" ? "active" : ""}
                  onClick={() => {
                    searchParams.delete("categorie");
                    setSearchParams(searchParams);
                  }}
                >
                  {t("shop.allCategories")}
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    className={activeCategory === cat.id ? "active" : ""}
                    onClick={() => toggleCategory(cat.id)}
                  >
                    {t(`categories.${cat.id}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-block">
            <h4>{t("shop.maxPrice", { price: formatPrice(maxPrice) })}</h4>
            <input
              type="range"
              min="2000"
              max={MAX_PRICE}
              step="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </aside>

        <div className="shop-content">
          <div className="shop-toolbar">
            <input
              type="search"
              placeholder={t("shop.searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="shop-search"
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {t("shop.sortBy", { option: t(opt.labelKey) })}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="shop-empty">
              <p>{t("shop.loading")}</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="shop-empty">
              <p>{t("shop.noResults")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Shop;
