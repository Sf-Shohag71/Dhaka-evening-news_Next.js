import Leftsidebar from "@/components/home/news/Leftsidebar";
import NewsCard from "@/components/home/news/NewsCard";
import RightSidebar from "@/components/home/news/RightSidebar";
import { getCategory, getNewsByCategoryId } from "@/lib/data";

const CategoryNewsPage = async ({ params }) => {
  const { id } = await params;

  const categories = await getCategory();
  const newsByCategory = await getNewsByCategoryId(id);
  // console.log("News of the category: ", newsByCategory);

  return (
    <div className="grid grid-cols-12 gap-4 container mx-auto my-15">
      <div className="col-span-3 pr-6">
        <Leftsidebar categories={categories} activeId={id} />
      </div>
      <div className="col-span-6">
        <h2 className="font-bold text-lg">News by category</h2>
        <div>
          {newsByCategory?.length > 0 ? (
            newsByCategory.map((news) => (
              <NewsCard key={news._id} news={news}></NewsCard>
            ))
          ) : (
            <h2 className="text-center text-lg">News not found!</h2>
          )}
        </div>
      </div>
      <div className="col-span-3">
        <RightSidebar />
      </div>
    </div>
  );
};

export default CategoryNewsPage;
