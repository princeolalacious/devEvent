import ExploreButton from "./component/btn";

const page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub For Every Dev <br /> Event You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups and Conferences, All in one Place{" "}
      </p>
      <ExploreButton />

      <div className="mt-20 space-y-7">
        <h3>Featured Events </h3>
        <ul className="events">
          {[1, 2, 3, 4, 5].map((events) => (
            <li key={events}>Event{events}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
