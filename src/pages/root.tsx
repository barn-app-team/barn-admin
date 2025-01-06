import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Root = () => {
  return (
    <div className="md:flex w-[100%]">
      <Sidebar />
      <main className="flex-1">
        <Navbar />
        <div className="outlet-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Root;
