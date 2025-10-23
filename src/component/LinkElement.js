import { Link, useLocation } from "react-router-dom";

function LinkElement(props) {
  const location = useLocation();
  return (
    <div className="px-4">
      <div className="flex bg-black text-white text-xs font-unbounded font-semibold space-x-4 rounded-full px-4 py-4 outline outline-1 outline-gray-600">
        {props.links.map((element, index) => (
          <Link to={element.path}>
            <div
              key={index}
              className={`relative flex px-3 py-2 rounded-full cursor-pointer group ${
                location.pathname === element.path
                  ? "text-orange-500 bg-gray-300/20 w-full h-full"
                  : "text-white"
              }`}
            >
              <div className="relative z-10 group-hover:scale-75 transition-transform duration-1000">
                {element.link.toUpperCase()}
              </div>
              {location.pathname !== element.path && (
                <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-gray-300/20 rounded-full opacity-50 transform -translate-x-1/2 -translate-y-1/2 group-hover:w-[100%] group-hover:h-[100%] transition-all duration-1000 ease-out"></div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default LinkElement;
