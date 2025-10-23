import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function HeaderSection() {
  return (
    <div className="flex justify-center items-center w-full">
      <div className="flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl font-unbounded space-y-2 text-white">
            <div>
              The Best{" "}
              <span className="relative inline-block bg-orange-500 rotate-6">
                <span className="block -rotate-6 text-black">Digital</span>
              </span>
            </div>
            <div className="flex space-x-2 items-center">
              <span>Marketing</span>
              <img
                src="img1.png"
                alt="announcement"
                className="w-20 h-20 bg-orange-500 rounded-full -rotate-12"
              />
              <span>Agency.</span>
            </div>
          </div>

          <div className="text-lg text-gray-400 space-y-2">
            <div>
              We believe in combining innovation design,sustainable practices
              and
            </div>
            <div>exceptional craftmanship to bring vision to life.</div>
          </div>

          <div className="flex items-center justify-center pt-8">
            <div className="flex items-center group hover:space-x-1 transition-transform duration-1000 cursor-pointer">
              <div className="bg-orange-500 px-4 py-2 rounded-l-full h-full">
                GET IN TOUCH
              </div>
              <div className="bg-orange-500 px-4 py-2 rounded-r-full">
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="-rotate-45 group-hover:rotate-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeaderSection;
