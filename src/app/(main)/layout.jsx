import BreakingNewsPage from "@/components/shared/BreakingNews";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";
import { getCategory } from "@/lib/data";
import { Suspense } from "react";

const MainLayout = async ({ children }) => {
  const categories = await getCategory();

  return (
    <>
      <Suspense fallback="Please wait...">
        <Header />
        <BreakingNewsPage />
        <Navbar categories={categories} />
        {children}
      </Suspense>
    </>
  );
};

export default MainLayout;
