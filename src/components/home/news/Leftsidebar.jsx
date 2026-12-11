import Link from "next/link";

const Leftsidebar = ({ categories, activeId }) => {
  return (
    <div>
      <h2 className="font-bold text-lg">All Caterogy</h2>
      <ul className="flex flex-col pl-4 gap-4 text-md py-4">
        {categories?.map((category) => (
          <li
            className={`${activeId === category.category_id && "bg-red-400 text-white rounded-sm"}`}
            key={category.category_id}
          >
            <Link
              className="block p-2"
              href={`/category/${category.category_id}`}
            >
              {category.category_name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leftsidebar;
