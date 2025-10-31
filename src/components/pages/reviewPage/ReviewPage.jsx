import scss from "./ReviewPage.module.scss";

const reviewers = [
  {
    id: 1,
    name: "Alice Johnson",
    review:
      "Amazing platform! I loved the experience and will definitely return.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 2,
    name: "Bob Smith",
    review: "Great interface and very smooth performance. Highly recommended!",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 3,
    name: "Charlie Brown",
    review:
      "Helped our team stay organized and productive. Five stars from me!",
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
  },
];

const ReviewPage = () => {
  return (
    <div className={scss.ReviewPage}>
      <div className="container">
        <div className={scss.content_title}>
          <h1>User Reviews</h1>
        </div>
        <div className={scss.content}>
          {reviewers.map((person) => (
            <div key={person.id} className={scss.card}>
              <img
                src={person.avatar}
                alt={person.name}
                className={scss.avatar}
              />
              <div className={scss.info}>
                <h3>{person.name}</h3>
                <p className={scss.review}>"{person.review}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
