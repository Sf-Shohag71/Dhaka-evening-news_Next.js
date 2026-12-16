// import Image from "next/image";
// import Link from "next/link";
// import { CiBookmark, CiShare2 } from "react-icons/ci";
// import { FaEye, FaStar } from "react-icons/fa";

// const NewsCard = ({ news }) => {
//   const {
//     _id,
//     title,
//     total_view,
//     author,
//     thumbnail_url,
//     rating,
//     image_url,
//     details,
//   } = news;

//   return (
//     <div className="card bg-base-100 shadow-sm">
//       <div className="card-body">
//         <div className="flex justify-between items-center bg-gray-100 p-4 rounded">
//           <div className="flex gap-4 items-center">
//             <Image
//               className="rounded-full"
//               src={author?.img}
//               alt={title}
//               width={40}
//               height={40}
//             />
//             <div>
//               <p className="font-semibold">{author?.name}</p>
//               <p className="text-xs">{author?.published_date}</p>
//             </div>
//           </div>
//           <div className="flex justify-between items-center gap-2">
//             <CiBookmark className="text-xl" />
//             <CiShare2 className="text-xl" />
//           </div>
//         </div>
//         <h2 className="card-title">{title}</h2>

//         <figure>
//           <Image
//             src={image_url}
//             alt={title}
//             width={600}
//             height={600}
//             className="w-full"
//           />
//         </figure>
//         <p className="line-clamp-3">{details}</p>
//         <hr className="text-gray-200 my-4" />
//         <div className="flex justify-between items-center">
//           <div className="flex gap-4 items-center">
//             <h2 className="flex items-center gap-1">
//               <FaStar className="text-yellow-400 text-lg" /> {rating?.number}
//             </h2>
//             <h2 className="flex items-center gap-1">
//               <FaEye className="text-lg" />
//               {total_view}
//             </h2>
//           </div>
//           <div>
//             <Link href={`/news/${_id}`}>
//                 <button className="btn btn-soft btn-error hover:text-white">See details</button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewsCard;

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
  } = news ?? {};

  const coverSrc = image_url || thumbnail_url;

  return (
    <article className="card bg-base-100 border border-base-200 shadow-xs rounded-md overflow-hidden transition-shadow duration-200 hover:shadow-md">
      {/* Top Author & Action Bar */}
      <div className="flex items-center justify-between bg-base-200/70 px-5 py-3.5 border-b border-base-200">
        <div className="flex items-center gap-3 min-w-0">
          {author?.img ? (
            <Image
              src={author.img}
              alt={author?.name || "Author"}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-base-300 flex items-center justify-center text-xs font-bold text-base-content/70 shrink-0">
              {(author?.name || "DN").slice(0, 2).toUpperCase()}
            </div>
          )}

          <div className="min-w-0">
            <p className="font-semibold text-sm text-base-content truncate">
              {author?.name || "Unknown Author"}
            </p>
            <p className="text-xs text-base-content/60">
              {author?.published_date || "Recently published"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-base-content/70 shrink-0">
          <button
            type="button"
            aria-label="Bookmark article"
            className="p-1.5 rounded-full hover:bg-base-300/60 hover:text-base-content transition-colors cursor-pointer"
          >
            <CiBookmark className="text-xl" />
          </button>
          <button
            type="button"
            aria-label="Share article"
            className="p-1.5 rounded-full hover:bg-base-300/60 hover:text-base-content transition-colors cursor-pointer"
          >
            <CiShare2 className="text-xl" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body p-5 gap-3.5">
        <Link href={`/news/${_id}`} className="group">
          <h2 className="card-title text-lg sm:text-xl font-bold leading-snug text-base-content group-hover:text-red-500 transition-colors">
            {title}
          </h2>
        </Link>

        {coverSrc && (
          <Link
            href={`/news/${_id}`}
            className="block overflow-hidden rounded-md bg-base-200"
          >
            <Image
              src={coverSrc}
              alt={title || "News article image"}
              width={800}
              height={450}
              className="w-full h-56 sm:h-64 object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </Link>
        )}

        <div className="space-y-1">
          <p className="text-sm leading-relaxed text-base-content/75 line-clamp-3">
            {details}
          </p>
          {/* <Link
            href={`/news/${_id}`}
            className="inline-block text-sm font-semibold text-amber-600 hover:text-amber-700 hover:underline"
          >
            Read More
          </Link> */}
        </div>

        {/* Footer Meta Row */}
        <div className="flex items-center justify-between pt-3.5 mt-1 border-t border-base-200">
          <div className="flex items-center gap-4 text-sm font-medium text-base-content/80">
            <span className="inline-flex items-center gap-1.5">
              <FaStar className="text-amber-400 text-base" />
              <span>{rating?.number ?? 0}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <FaEye className="text-base-content/60 text-base" />
              <span>{total_view ?? 0}</span>
            </span>
          </div>

          <Link
            href={`/news/${_id}`}
            className="btn btn-sm btn-soft btn-error hover:text-white"
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
