import { useParams } from "react-router-dom";
import {
  useGetOneProductQuery,
  useGetProductsQuery,
} from "../../../features/productApi";
import scss from "./DetailsPage.module.scss";
const DetailsPage = () => {
  const { id } = useParams();
  const {
    data: product,
    getOneProduct,
    isLoading,
    error,
  } = useGetOneProductQuery(id);
  return (
    <div className={scss.DetailsPage}>
      <div className="container">
        {isLoading ? (
          <div className="loader"></div>
        ) : (
          <div className={scss.content}>
            <img src={product?.image} alt="" />
            <div className={scss.content_text}>
              <h1>{product?.name}</h1>
              <h2>{product?.description}</h2>
              <p>{product?.price}</p>
              <button>To basket</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsPage;
