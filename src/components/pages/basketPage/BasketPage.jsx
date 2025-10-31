import { useState } from "react";
import scss from "./BasketPage.module.scss";
const BasketPage = () => {
  const [count, setCount] = useState(1);
  return (
    <div className={scss.BasketPage}>
      <div className="container">
        <div className={scss.content_title}>
          <h1>Basket</h1>
        </div>
        <div className={scss.content}>
          <div className={scss.basketBox}>
            <img
              src="https://static.nike.com/a/images/t_default/e0fb6865-40f1-4610-bb5e-76540224e72c/NIKE+DOWNSHIFTER+13.png"
              alt=""
            />
            <div className={scss.title}>
              <h1>Nike</h1>
              <p>1200$</p>
            </div>
            <div className={scss.action}>
              <div className={scss.count}>
                <p onClick={() => setCount(count > 1 ? count - 1 : count)}>-</p>
                <h1>{count}</h1>
                <p onClick={() => setCount(count + 1)}>+</p>
              </div>
              <button>Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasketPage;
