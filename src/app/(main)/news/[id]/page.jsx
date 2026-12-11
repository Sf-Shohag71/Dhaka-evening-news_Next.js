import RightSidebar from "@/components/home/news/RightSidebar";
import { getNewsDetailsById } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";
import { CiBookmark, CiShare2 } from "react-icons/ci";

// Dynamic metadata generation with post title
export async function generateMetadata({ params }) {
  const { id } = await params;
  const news = await getNewsDetailsById(id);
  return {
    title: news.title,
    description: news.details,
  };
}

const NewsDetailsPage = async ({ params }) => {
  const { id } = await params;
  const {
    _id,
    title,
    total_view,
    author,
    category_id,
    thumbnail_url,
    rating,
    image_url,
    details,
  } = await getNewsDetailsById(id);

  return (
    <>
      <div className="grid grid-cols-12 gap-4 container mx-auto my-15">
        <div className="card bg-base-100 shadow-sm col-span-9">
          <div className="card-body">
            <div className="flex justify-between items-center bg-gray-100 p-4 rounded">
              <div className="flex gap-4 items-center">
                <Image
                  className="rounded-full"
                  src={author?.img}
                  alt={title}
                  width={40}
                  height={40}
                />
                <div>
                  <p className="font-semibold">{author?.name}</p>
                  <p className="text-xs">{author?.published_date}</p>
                </div>
              </div>
              <div className="flex justify-between items-center gap-2">
                <CiBookmark className="text-xl" />
                <CiShare2 className="text-xl" />
              </div>
            </div>

            <figure>
              <Image
                src={image_url}
                alt={title}
                width={600}
                height={600}
                className="w-full"
              />
            </figure>

            <h2 className="card-title py-4">{title}</h2>
            <p>{details}</p>

            <div className="mt-6">
              <Link href={`/category/${category_id}`}>
                <button className="btn btn-error text-white hover:text-white">
                  <BsArrowLeft /> All news in this category
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="col-span-3">
          <RightSidebar />
        </div>
      </div>
    </>
  );
};

export default NewsDetailsPage;
