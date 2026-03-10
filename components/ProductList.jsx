import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useProducts } from "../hooks/useProduct";
import ProductItem from "./ProductItem.jsx";

const ProductList = () => {
  const { products, isLoading, error } = useProducts();
  const searchTerm = useSelector((state) => state.search.term);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    const lower = searchTerm.toLowerCase();
    return products.filter((product) =>
      product.title.toLowerCase().includes(lower) ||
      (product.description && product.description.toLowerCase().includes(lower))
    );
  }, [products, searchTerm]);

  if (isLoading) {
    return <div className="center">Loading products…</div>;
  }

  if (error) {
    return (
      <div className="center error">
        <p>Unable to load products.</p>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section className="product-list">
      {filteredProducts.length === 0 ? (
        <div className="center">
          <p>No products match your search.</p>
        </div>
      ) : (
        filteredProducts.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))
      )}
    </section>
  );
};

export default ProductList;
