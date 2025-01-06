import { Link } from "react-router-dom";
import empty from "../assets/empty-state-disabled.png";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

const ErrorPage = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <div className="md:flex w-[100%]">
      {isAuthenticated ? <Sidebar /> : null}
      <main className="flex-1">
        {isAuthenticated ? <Navbar /> : null}
        <div className="outlet-container">
          <ErrorComponent />
        </div>
      </main>
    </div>
  );
};

const ErrorComponent = () => {
  return (
    <div className="px-6 lg:px-16 py-12 text-center flex justify-center items-center">
      <div className="flex flex-col items-center justify-center">
        <img src={empty} alt="empty-state" width={200} />
        <h2 className="text-[5rem] font-bold">404</h2>
        <p className="font-[500] text-[1.5rem] text-[#1A1A21]">
          Page not found. You can go back to the Dashboard.
        </p>
        <Link
          to="/"
          className="mt-4 px-4 py-[0.7rem] border bg-[var(--primary-color)] border-[var(--primary-color)] rounded-md text-white hover:bg-white hover:text-[var(--primary-color)] transition-all block w-fit"
        >
          Dashboard
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
