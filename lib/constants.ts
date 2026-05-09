export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Conf 2025",
    image: "/images/event1.png",
    slug: "react-conf-2025",
    location: "Las Vegas, Nevada",
    date: "May 15-16, 2025",
    time: "9:00 AM PM"
  },
  {
    title: "Next.js Conf",
    image: "/images/event2.png",
    slug: "nextjs-conf-2025",
    location: "San Francisco, California",
    date: "June 2-4, 2025",
    time: "11:00 AM"
  },
  {
    title: "Web Summit 2025",
    image: "/images/event3.png",
    slug: "web-summit-2025",
    location: "Lisbon, Portugal",
    date: "November 3-6, 2025",
    time: "1:15 PM"
  },
  {
    title: "GraphQL Conference",
    image: "/images/event4.png",
    slug: "graphql-conference-2025",
    location: "Amsterdam, Netherlands",
    date: "July 18-19, 2025",
    time: "5:00 PM"
  },
  {
    title: "TypeScript Conf",
    image: "/images/event5.png",
    slug: "typescript-conf-2025",
    location: "Seattle, Washington",
    date: "August 22-23, 2025",
    time: "12:00 PM"
  },
  {
    title: "JSConf EU",
    image: "/images/event6.png",
    slug: "jsconf-eu-2025",
    location: "Berlin, Germany",
    date: "September 19-21, 2025",
    time: "7:00 PM"
  },
];
