import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const RightSidebar = () => {
  return (
    <div>
      <h2 className="font-bold text-lg mb-4">Login with</h2>
      <div className="flex flex-col gap-2">
        <button className="btn border-b-2 border-b-red-500"><FcGoogle /> Login with Google</button>
      </div>
      <div className="flex flex-col gap-2 mt-2">
        <button className="btn border-b-2 border-b-gray-600"><FaGithub /> Login with Google</button>
      </div>
    </div>
  );
};

export default RightSidebar;
