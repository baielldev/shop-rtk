import scss from "./HomePage.module.scss";
import MainCard from "./mainCard/MainCard";
import SendMessage from "./sendMessage/SendMessage";
import About from "./about/About";

const HomePage = () => {
  return (
    <div className={scss.HomePage}>
      <div className="container">
        <MainCard />
        <div className={scss.page}>
          <SendMessage />
          <About />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
