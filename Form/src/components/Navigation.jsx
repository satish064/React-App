import logo from "../assets/logo.png";

const Navigation = () => {
  return (
    <nav className="w-full h-[72px] shadow-2xl">
      <div className="flex max-w-6xl mx-auto justify-between items-center font-Poppins">
        <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <ul className="flex gap-2 text-xl font-medium">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      </div>
    </nav>
  )
};

export default Navigation;
