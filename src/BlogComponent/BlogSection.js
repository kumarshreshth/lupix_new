import { useEffect, useRef, useState } from "react";

function BlogSection() {
  const blog = Array(6).fill("");
  const [cursor, setCursor] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const referenceArray = useRef([]);

  useEffect(
    (e) => {
      const mouseCursor = (e) => {
        setPosition({ x: e.clientX, y: e.clientY });
        check(e.clientX, e.clientY);
      };

      const handleScroll = () => {
        check(position.x, position.y);
      };

      const check = (x, y) => {
        let boolCheck = null;
        referenceArray.current.forEach((element, index) => {
          if (!element) return;

          const reference = element.getBoundingClientRect();
          if (
            x >= reference.left &&
            x <= reference.right &&
            y >= reference.top &&
            y <= reference.bottom
          ) {
            boolCheck = index + 1;
          }
        });
        setCursor(boolCheck);
      };

      window.addEventListener("mousemove", mouseCursor);
      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("mousemove", mouseCursor);
        window.removeEventListener("scroll", handleScroll);
      };
    },
    [position]
  );
  return (
    <div className="flex flex-col justify-center items-center w-full space-y-10">
      <div className="text-5xl text-white font-unbounded">
        Our Exclusive Blogs
      </div>
      <div className="pt-20 grid grid-cols-3 gap-8 w-full">
        {blog.map((element, index) => (
          <div
            key={index}
            ref={(el) => (referenceArray.current[index] = el)}
            className={`h-[400px] outline outline-1 outline-white/10 rounded-2xl relative ${
              cursor ? "cursor-none" : ""
            }`}
          >
            <div
              className={`absolute inset-0 w-full rounded-2xl pointer-events-none ${
                cursor === index + 1 ? "bg-gray-300" : ""
              }`}
            >
              {cursor && (
                <div
                  className="fixed z-10"
                  style={{
                    left: `${position.x - 48}px`,
                    top: `${position.y - 48}px`,
                  }}
                >
                  <div className="w-24 h-24">
                    <div className="text-lg font-semibold font-unbounded bg-orange-500 w-24 h-24 rounded-full flex items-center justify-center absolute inset-0">
                      VIEW
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogSection;
