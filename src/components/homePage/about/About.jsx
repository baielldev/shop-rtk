import scss from "./About.module.scss";
const About = () => {
  return (
    <div className={scss.About}>
      <div className="container">
        <div className={scss.content}>
          <img
            src="https://static.vecteezy.com/system/resources/previews/007/931/694/non_2x/about-us-button-about-us-text-template-for-website-about-us-icon-flat-style-vector.jpg"
            alt=""
          />
          <h1>About Us</h1>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui
            repudiandae id eligendi assumenda obcaecati incidunt dolor. Quas,
            rerum. Consequatur consequuntur saepe dolorum. Expedita facere
            maxime debitis, itaque et saepe veniam? Fugit temporibus at illum
            tempore id praesentium vel voluptatem nesciunt delectus enim magnam
            porro qui officia est vero consequuntur, sequi quod. Consectetur a
            debitis ea magni, repellendus repellat eveniet neque. Cumque placeat
            aliquam magni voluptas, doloribus culpa ducimus perspiciatis minima
            ex sequi dolor, tenetur recusandae sint voluptatem debitis at fugit
            saepe neque. Et a odio sapiente. Excepturi veniam porro fugit!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
