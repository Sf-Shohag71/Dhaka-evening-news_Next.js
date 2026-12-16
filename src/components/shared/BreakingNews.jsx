"use client";

import Marquee from "react-fast-marquee";

const breakingNews = [
  {
    id: 1,
    title:
      "Saudi-led coalition intercepts two Houthi cruise missiles over Riyadh region",
  },
  {
    id: 2,
    title:
      "US alleges Chinese CEO worked with Megaspeed to divert Nvidia technology to China",
  },
  {
    id: 3,
    title:
      "Far-right AfD takes power in East German state for first time since WWII",
  },
  {
    id: 4,
    title:
      "Bangladesh Army reports progress in rescue efforts for three hostages in Rangamati",
  },
  {
    id: 5,
    title: "Forex market stays volatile despite $1.2 billion injection",
  },
  {
    id: 6,
    title:
      "Cyclone Kani intensifies, posing severe threat to Sri Lanka and the Maldives",
  },
  {
    id: 7,
    title:
      "Samsung advances AI-RAN technology in South Korea on the road to 6G",
  },
];

const BreakingNewsPage = () => {
  return (
    <div className="hidden lg:flex justify-between items-center gap-4 p-4 container mx-auto bg-gray-100">
      <button type="button" className="btn bg-red-600 text-white shrink-0">
        Latest
      </button>
      <Marquee pauseOnHover={true} loop={0}>
        {breakingNews.map((news) => (
          <span className="px-1" key={news.id}>
            {news.title} |{" "}
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default BreakingNewsPage;
