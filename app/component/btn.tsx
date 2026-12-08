"use client";

import posthog from "posthog-js";

const ExploreButton = () => {
  return (
    <button
      type="button"
      id="explore-btn"
      onClick={() => {
        console.log("Click");
        if (
          process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() &&
          process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim()
        ) {
          posthog.capture("explore_events_clicked");
        }
      }}
      className="mx-auto  mt-7"
    >
      <a href="#events">
        Explore Events <img src="/icons/arrow-down.svg" alt="arrow-down" />
      </a>
    </button>
  );
};

export default ExploreButton;
