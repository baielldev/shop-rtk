import Footer from "./footer/Footer";
import Header from "./header/Header";
import scss from "./Layout.module.scss";
const Layout = ({ children }) => {
  return (
    <div className={scss.Layout}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
