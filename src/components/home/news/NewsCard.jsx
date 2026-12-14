import Image from "next/image";
import Link from "next/link";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    _id,
    title,
    total_view,
    author,
    thumbnail_url,
    rating,
    image_url,
    details,
  } = news;

  
  return (
    <div className="card bg-base-100 shadow-sm">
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
        <h2 className="card-title">{title}</h2>

        <figure>
          <Image
            src={image_url}
            alt={title}
            width={600}
            height={600}
            className="w-full"
          />
        </figure>
        <p className="line-clamp-3">{details}</p>
        <hr className="text-gray-200 my-4" />
        <div className="flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <h2 className="flex items-center gap-1">
              <FaStar className="text-yellow-400 text-lg" /> {rating?.number}
            </h2>
            <h2 className="flex items-center gap-1">
              <FaEye className="text-lg" />
              {total_view}
            </h2>
          </div>
          <div>
            <Link href={`/news/${_id}`}>
                <button className="btn btn-soft btn-error hover:text-white">See details</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
