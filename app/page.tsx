import ExploreButton from "./component/btn";
import EventCards from "@/components/EventCards";
import { events } from "@/lib/constants";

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
          {events.map((event) => (
            <li key={event.title}>
              <EventCards {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
