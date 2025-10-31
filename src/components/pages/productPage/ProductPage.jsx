import { useState, useMemo } from "react";
import { useGetProductsQuery } from "../../../features/productApi";
import scss from "./ProductPage.module.scss";
import { Link } from "react-router-dom";

const ProductPage = () => {
  const { data = [], isLoading, error } = useGetProductsQuery();
  const [sortType, setSortType] = useState("sort");

  const sortedProducts = useMemo(() => {
    if (!data.data) return [];

    const products = [...data.data];

    switch (sortType) {
      case "a-z":
        return products.sort((a, b) => a.name.localeCompare(b.name));
      case "z-a":
        return products.sort((a, b) => b.name.localeCompare(a.name));
      case "min":
        return products.sort((a, b) => a.price - b.price);
      case "max":
        return products.sort((a, b) => b.price - a.price);
      default:
        return products;
    }
  }, [data, sortType]);

  return (
    <div className={scss.ProductPage}>
      <div className="container">
        <div className={scss.content_title}>
          <h1>Products</h1>
        </div>

        <div className={scss.filtered}>
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="sort">Sort</option>
            <option value="a-z">A-Z</option>
            <option value="z-a">Z-A</option>
            <option value="min">Min</option>
            <option value="max">Max</option>
          </select>
        </div>

        <div className={scss.content}>
          {isLoading ? (
            <div className="loader"></div>
          ) : (
            sortedProducts.map((item, index) => (
              <div key={index} className={scss.cardBox}>
                <Link to={`/product/${item._id}`}>
                  <img src={item.image} alt={item.name} />
                </Link>
                <h1>{item.name}</h1>
                <p>{item.price}$</p>
                <button>Details</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
