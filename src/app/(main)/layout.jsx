import BreakingNewsPage from "@/components/shared/BreakingNews";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";
import { Suspense } from "react";

const MainLayout = ({ children }) => {
  return (
    <>
      <Suspense fallback="Please wait...">
        <Header />
        <BreakingNewsPage />
        <Navbar />
        {children}
      </Suspense>
      
    </>
  );
};

export default MainLayout;
