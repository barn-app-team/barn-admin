import LanguageSelect from "../LanguageSelect";

const AuthNavbar = () => {
  return (
    <nav className="px-4 lg:px-8 py-6 bg-white sticky top-0 z-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img src="/logo-icon.png" alt="logo" className="w-[50px]" />
        <h1 className="text-black font-medium">BARN</h1>
      </div>

      <LanguageSelect />
    </nav>
  );
};

export default AuthNavbar;
