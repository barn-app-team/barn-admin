const AuthNavbar = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white px-4 py-4 lg:px-8">
      <div className="flex items-center gap-2">
        <img src="/logo-icon.png" alt="" width="40" height="40" />
        <span className="text-xl font-semibold">BARN</span>
      </div>
    </header>
  );
};

export default AuthNavbar;
