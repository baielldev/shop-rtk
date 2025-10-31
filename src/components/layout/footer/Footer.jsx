import { Link } from "react-router-dom";
import scss from "./Footer.module.scss";
import { navHeader } from "../../../constants/common";

const Footer = () => {
  return (
    <footer className={scss.footer}>
      <div className="container">
        <div className={scss.top}>
          <Link to="/" className={scss.logo}>
            Dordoi.kg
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
        </div>
        <div className={scss.bottom}>
          <p>© {new Date().getFullYear()} Dordoi.kg</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
