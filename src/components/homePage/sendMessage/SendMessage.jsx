import scss from "./SendMessage.module.scss";
const SendMessage = () => {
  return (
    <div className={scss.SendMessage}>
      <div className="container">
        <div className={scss.content}>
          <h1>Contact</h1>
          <form>
            <input type="text" placeholder="ava" />
            <input type="text" placeholder="name" />
            <input type="text" placeholder="num" />
            <textarea placeholder="message" name="message" id=""></textarea>
            <button>send</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SendMessage;
