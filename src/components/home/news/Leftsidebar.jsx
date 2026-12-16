// import Link from "next/link";

// const Leftsidebar = ({ categories, activeId }) => {
//   return (
//     <div>
//       <h2 className="font-bold text-lg">All Caterogy</h2>
//       <ul className="flex flex-col pl-4 gap-4 text-md py-4">
//         {categories?.map((category) => (
//           <li
//             className={`${activeId === category.category_id && "bg-red-400 text-white rounded-sm"}`}
//             key={category.category_id}
//           >
//             <Link
//               className="block p-2"
//               href={`/category/${category.category_id}`}
//             >
//               {category.category_name}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Leftsidebar;

import { getNewsByCategoryId } from "@/lib/data";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt } from "react-icons/fa";

const Leftsidebar = async ({ categories, activeId }) => {
  const sportsCategory = categories?.find(
    (category) => category.category_name?.toLowerCase() === "sports",
  );
  const sportsCategoryId = sportsCategory?.category_id ?? "05";

  const sportsNews = await getNewsByCategoryId(sportsCategoryId);
  const featuredSports = Array.isArray(sportsNews)
    ? sportsNews.slice(0, 4)
    : [];

  return (
    <aside className="space-y-8">
      {/* All Category Section (Desktop Only) */}
      <div className="hidden lg:block">
        <h2 className="font-bold text-lg text-base-content">All Category</h2>
        <ul className="flex flex-col pl-2 gap-2 text-md py-4">
          {categories?.map((category) => {
            const isActive = activeId === category.category_id;
            return (
              <li
                key={category.category_id}
                className={`rounded-sm transition-colors ${
                  isActive
                    ? "bg-red-500 text-white font-semibold"
                    : "text-base-content/80 hover:bg-base-200"
                }`}
              >
                <Link
                  className="block px-3 py-2"
                  href={`/category/${category.category_id}`}
                >
                  {category.category_name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Sports News Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-base-300 pb-2">
          <h2 className="font-bold text-lg text-base-content">Sports</h2>
          <Link
            href={`/category/${sportsCategoryId}`}
            className="text-xs font-medium text-red-500 hover:underline"
          >
            See all
          </Link>
        </div>

        <div className="flex flex-col gap-5">
          {featuredSports.map((article) => {
            const rawDate = article?.author?.published_date;
            const parsedDate = rawDate ? new Date(rawDate) : null;
            const formattedDate =
              parsedDate && !Number.isNaN(parsedDate.getTime())
                ? format(parsedDate, "MMM dd, yyyy")
                : "Recent";

            return (
              <article
                key={article._id}
                className="group flex flex-col gap-2.5 border-b border-base-200 pb-4 last:border-b-0 last:pb-0"
              >
                <Link
                  href={`/news/${article._id}`}
                  className="overflow-hidden rounded-lg bg-base-200"
                >
                  <Image
                    src={article.thumbnail_url || article.image_url}
                    alt={article.title}
                    width={300}
                    height={300}
                    className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <Link href={`/news/${article._id}`}>
                  <h3 className="font-semibold text-sm leading-snug text-base-content line-clamp-2 group-hover:text-red-500 transition-colors">
                    {article.title}
                  </h3>
                </Link>

                <div className="flex items-center justify-between text-xs text-base-content/60">
                  <span className="font-medium text-base-content/80">
                    {sportsCategory?.category_name || "Sports"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[11px]" />
                    <span>{formattedDate}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </aside>
  );
};

export default Leftsidebar;
