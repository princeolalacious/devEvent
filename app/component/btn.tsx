"use client";

const ExploreButton = () => {
  return (
    <button
      type="button"
      id="explore-btn"
      onClick={() => console.log("Click")}
      className="mx-auto  mt-7"
    >
      <a href="#events">
        Explore Events <img src="/icons/arrow-down.svg" alt="arrow-down" />
      </a>
    </button>
  );
};

export default ExploreButton;
