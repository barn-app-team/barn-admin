import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Root = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);

  return (
    <div className="min-h-screen md:flex">
      <Sidebar
        opened={navigationOpen}
        onClose={() => setNavigationOpen(false)}
      />
      <main id="main-content" className="min-w-0 flex-1" tabIndex={-1}>
        <Navbar
          navigationOpen={navigationOpen}
          onOpenNavigation={() => setNavigationOpen(true)}
        />
        <div className="outlet-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Root;
