// import Leftsidebar from "@/components/home/news/Leftsidebar";
// import NewsCard from "@/components/home/news/NewsCard";
// import RightSidebar from "@/components/home/news/RightSidebar";
// import { getCategory, getNewsByCategoryId } from "@/lib/data";

// const CategoryNewsPage = async ({ params }) => {
//   const { id } = await params;

//   const categories = await getCategory();
//   const newsByCategory = await getNewsByCategoryId(id);
//   // console.log("News of the category: ", newsByCategory);

//   return (
//     <div className="grid grid-cols-12 gap-4 container mx-auto my-15">
//       <div className="col-span-3 pr-6">
//         <Leftsidebar categories={categories} activeId={id} />
//       </div>
//       <div className="col-span-6">
//         <h2 className="font-bold text-lg">News by category</h2>
//         <div>
//           {newsByCategory?.length > 0 ? (
//             newsByCategory.map((news) => (
//               <NewsCard key={news._id} news={news}></NewsCard>
//             ))
//           ) : (
//             <h2 className="text-center text-lg">News not found!</h2>
//           )}
//         </div>
//       </div>
//       <div className="col-span-3">
//         <RightSidebar />
//       </div>
//     </div>
//   );
// };

// export default CategoryNewsPage;

import Leftsidebar from "@/components/home/news/Leftsidebar";
import NewsFeedList from "@/components/home/news/NewsFeedList";
import RightSidebar from "@/components/home/news/RightSidebar";
import { getCategory, getNewsByCategoryId } from "@/lib/data";

const DEFAULT_CATEGORY_ID = "01";

const CategoryNewsPage = async ({ params }) => {
  const resolvedParams = params ? await params : {};
  const id = resolvedParams?.id ?? DEFAULT_CATEGORY_ID;

  const categories = await getCategory();
  const newsByCategory = await getNewsByCategoryId(id);

  const currentCategory = categories?.find(
    (category) => String(category.category_id) === String(id),
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-6 sm:my-10 lg:my-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main News Feed (Only visible element on mobile & tablet; center column on desktop) */}
        <main className="col-span-1 lg:col-span-6 lg:order-2 min-w-0">
          <h2 className="font-bold text-lg sm:text-xl text-base-content mb-4">
            {currentCategory?.category_name || "All News"}
          </h2>

          {newsByCategory?.length > 0 ? (
            <NewsFeedList key={id} newsList={newsByCategory} />
          ) : (
            <div className="bg-base-100 border border-base-200 rounded-md p-8 text-center">
              <h2 className="text-base sm:text-lg font-medium text-base-content/75">
                News not found!
              </h2>
            </div>
          )}
        </main>

        {/* Left Sidebar (Desktop only, stays anchored on left while scrolling) */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:order-1 lg:col-span-3 lg:border-r lg:border-base-200 lg:pr-6">
          <Leftsidebar categories={categories} activeId={id} />
        </aside>

        {/* Right Sidebar (Desktop only, stays anchored on right while scrolling) */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:order-3 lg:col-span-3">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
};

export default CategoryNewsPage;
