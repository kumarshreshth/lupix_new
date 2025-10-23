import LinkElement from "./LinkElement.js";

function Navbar() {
  const links = [
    { link: "home", path: "/" },
    { link: "about", path: "/about" },
    { link: "services", path: "/services" },
    { link: "reviews", path: "/review" },
    { link: "blog", path: "/articles" },
    { link: "contact", path: "/contact-us" },
  ];
  return (
    <div className="px-10 py-5 bg-black/20">
      <div className="flex items-center">
        <div className="flex items-center space-x-2 w-1/4">
          <img src="./logo.png" alt="Lupix" className="w-14 h-12" />
          <p className="text-white font-bold text-4xl">LUPIX</p>
        </div>
        <LinkElement links={links} />
      </div>
    </div>
  );
}

export default Navbar;
