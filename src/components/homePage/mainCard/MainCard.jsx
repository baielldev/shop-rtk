import { Link } from "react-router-dom";
import { useGetProductsQuery } from "../../../features/productApi";
import scss from "./MainCard.module.scss";
const MainCard = () => {
  const { data = [], isLoading, error } = useGetProductsQuery();
  return (
    <div className={scss.MainCard}>
      <div className="container">
        <div className={scss.content_title}>
          <h1>Our Product</h1>
        </div>
        <div className={scss.content}>
          {isLoading ? (
            <div className="loader"></div>
          ) : (
            data.data
              .map((item, index) => (
                <div key={index} className={scss.cardBox}>
                  <Link to={`/product/${item._id}`}>
                    <img src={item.image} alt="" />
                  </Link>
                  <h1>{item.name}</h1>
                  <p>{item.price}$</p>
                  <button>Details</button>
                </div>
              ))
              .reverse()
              .slice(0, 4)
          )}
        </div>
      </div>
    </div>
  );
};

export default MainCard;
