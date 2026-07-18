import axiosClient from "./axiosClient";

const normalizeProduct = (product) => ({ ...product, id: product._id });

export const fetchProducts = async (params = {}) => {
  const { data } = await axiosClient.get("/products", {
    params: { limit: 100, ...params },
  });

  return { ...data, products: data.products.map(normalizeProduct) };
};

export const fetchProductBySlug = async (slug) => {
  const { data } = await axiosClient.get(`/products/${slug}`);
  return normalizeProduct(data);
};

export const fetchRelatedProducts = async (product, limit = 4) => {
  const { products } = await fetchProducts({ category: product.category, limit: limit + 1 });
  return products.filter((p) => p.id !== product.id).slice(0, limit);
};
