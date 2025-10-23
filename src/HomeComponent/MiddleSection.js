import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";

function MiddleSection() {
  const text = Array(5).fill("Best Marketing Agency");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState(false);
  const ref = useRef(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const mouseCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      check(e.clientX, e.clientY);
    };

    const handleScroll = () => {
      check(position.x, position.y);
    };

    const check = (x, y) => {
      if (!ref.current) return;

      const reference = ref.current?.getBoundingClientRect();
      const boolCheck =
        x >= reference.left &&
        x <= reference.right &&
        y >= reference.top &&
        y <= reference.bottom;
      setCursor(boolCheck);
    };

    window.addEventListener("mousemove", mouseCursor);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", mouseCursor);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [position]);

  useEffect(() => {
    if (showVideo) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
    } else {
      const scrollY = -parseInt(document.body.style.top || "0");
      document.body.style.position = "";
      document.body.style.top = "";
      window.scrollTo(0, scrollY);
    }
  }, [showVideo]);

  return (
    <div className="relative" ref={ref}>
      <div
        className={`bg-gradient-to-b from-black to-orange-400 h-[800px] border-b-2 border-orange-500 w-full mt-40 relative overflow-hidden ${
          cursor ? "cursor-none" : ""
        }`}
        onClick={() => {
          setShowVideo(true);
        }}
      >
        <div className="flex items-center h-full whitespace-nowrap space-x-20">
          <div className="flex flex-row space-x-20 animate-marquee">
            <div className="flex items-center space-x-20 text-white">
              {text.map((item, index) => (
                <span
                  key={index}
                  className="text-6xl font-unbounded font-semibold"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex items-center space-x-20 text-white">
              {text.map((item, index) => (
                <span
                  key={`duplicate-${index}`}
                  className="text-6xl font-unbounded font-semibold"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute top-0 left-0 z-10 w-full h-full">
          <img
            src="./img2.png"
            alt="personimage"
            className="w-full h-full bg-"
          />
        </div>

        <div className="absolute z-10 -bottom-44 left-0 w-full h-64">
          <div className="flex justify-center items-center">
            <div className="flex justify-center space-x-4 w-1/4 outline outline-1 outline-white rounded-3xl px-4 py-2">
              <span className="text-xl text-gray-200 font-unbounded">#10 </span>
              <span className="text-xl text-gray-200 font-unbounded">
                DIGITAL MARKETING AGENCY IN GURGAON
              </span>
            </div>
          </div>
        </div>

        {cursor && (
          <div
            className="fixed z-10 backdrop-blur-sm rounded-full pointer-events-none"
            style={{
              left: `${position.x - 48}px`,
              top: `${position.y - 48}px`,
            }}
          >
            <div className="w-24 h-24">
              <svg viewBox="0 0 100 100" className="inset-0 animate-spin">
                <path
                  id="circlePath"
                  d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
                  fill="none"
                />
                <text fill="white" fontSize="10" fontWeight="500">
                  <textPath href="#circlePath" startOffset="0%">
                    <tspan dy="0">PLAY VIDEO • </tspan>
                    <tspan dy="0">KNOW ABOUT US • </tspan>
                    <tspan dy="0">PLAY VIDEO • </tspan>
                  </textPath>
                </text>
              </svg>

              <div className="bg-white/20 w-24 h-24 rounded-full flex items-center justify-center absolute inset-0">
                <FontAwesomeIcon icon={faPlay} className="text-3xl" />
              </div>
            </div>
          </div>
        )}
      </div>

      {showVideo && (
        <div
          className="fixed inset-0 z-40 bg-black/90 flex justify-center items-center cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setShowVideo(false);
          }}
        >
          <div className="flex justify-center items-center w-full h-full">
            <div className="w-1/2 h-1/2">
              <iframe
                width="100%"
                height="100%"
                title="video"
                src="https://www.youtube.com/embed/QuqEvYVMJoc?si=Q8lV3hu-QrUhZ4Gt&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=1"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MiddleSection;
