import { Link } from "react-router-dom";
import scss from "./Header.module.scss";
import { navHeader } from "../../../constants/common";
import BasketIcon from "../../../ui/icon/BasketIcon";
const Header = () => {
  return (
    <header className={scss.header}>
      <div className="container">
        <div className={scss.content}>
          <Link to="/">
            <h1>Dordoi.kg</h1>
          </Link>
          <nav>
            {navHeader.map((item, index) => (
              <div key={index}>
                <Link to={item.path}>
                  <p>{item.name}</p>
                </Link>
              </div>
            ))}
          </nav>
          <Link to="/basket">
            <BasketIcon />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
