export interface Event {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    image: "/images/event1.png",
    title: "PyCon US 2026",
    slug: "pycon-us-2026",
    location: "Long Beach Convention Center, Long Beach, CA",
    date: "May 13-19, 2026",
    time: "All day",
  },
  {
    image: "/images/event2.png",
    title: "GitHub Universe 2026",
    slug: "github-universe-2026",
    location: "San Francisco, CA",
    date: "October 28-29, 2026",
    time: "All day",
  },
  {
    image: "/images/event3.png",
    title: "AWS re:Invent 2026",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, NV",
    date: "November 30-December 4, 2026",
    time: "All day",
  },
  {
    image: "/images/event4.png",
    title: "KubeCon + CloudNativeCon Europe 2027",
    slug: "kubecon-cloudnativecon-europe-2027",
    location: "Barcelona, Spain",
    date: "March 15-18, 2027",
    time: "All day",
  },
  {
    image: "/images/event5.png",
    title: "Web Summit Lisbon 2027",
    slug: "web-summit-lisbon-2027",
    location: "Lisbon, Portugal",
    date: "November 8-11, 2027",
    time: "All day",
  },
  {
    image: "/images/event6.png",
    title: "KubeCon + CloudNativeCon North America 2027",
    slug: "kubecon-cloudnativecon-north-america-2027",
    location: "New Orleans, LA",
    date: "November 8-11, 2027",
    time: "All day",
  },
];
