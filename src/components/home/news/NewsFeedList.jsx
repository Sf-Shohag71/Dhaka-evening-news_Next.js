"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import NewsCard from "./NewsCard";

const INITIAL_COUNT = 10;
const LOAD_MORE_STEP = 5;

const NewsFeedList = ({ newsList = [] }) => {
  const uniqueArticles = useMemo(() => {
    if (!Array.isArray(newsList)) return [];

    const seenIds = new Set();
    return newsList.filter((item, index) => {
      if (!item) return false;
      const key = item._id ?? `idx-${index}`;
      if (seenIds.has(key)) return false;
      seenIds.add(key);
      return true;
    });
  }, [newsList]);

  const [prevNewsList, setPrevNewsList] = useState(newsList);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef(null);

  if (prevNewsList !== newsList) {
    setPrevNewsList(newsList);
    setVisibleCount(INITIAL_COUNT);
    setIsLoading(false);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const displayedNews = uniqueArticles.slice(0, visibleCount);
  const hasMore = visibleCount < uniqueArticles.length;

  const handleSeeMore = () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);

    timerRef.current = setTimeout(() => {
      setVisibleCount((prev) =>
        Math.min(prev + LOAD_MORE_STEP, uniqueArticles.length),
      );
      setIsLoading(false);
      timerRef.current = null;
    }, 300);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5">
        {displayedNews.map((news, index) => (
          <NewsCard key={news._id ?? `news-${index}`} news={news} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={handleSeeMore}
            disabled={isLoading}
            aria-busy={isLoading}
            className={`btn btn-outline border-base-300 px-6 gap-2 transition-opacity ${
              isLoading
                ? "opacity-55 cursor-not-allowed"
                : "hover:border-red-500 hover:bg-red-500/10"
            }`}
          >
            {isLoading ? (
              <>
                <span>Loading</span>
                <span
                  className="loading loading-bars loading-xs"
                  aria-hidden="true"
                />
              </>
            ) : (
              <span>See more</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default NewsFeedList;
