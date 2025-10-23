import { useEffect, useState } from "react";

function BlogSection() {
  const blog = Array(6).fill("");
  const [cursor, setCursor] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect((e) => {
    const mouseCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", mouseCursor);

    return () => window.removeEventListener("mousemove", mouseCursor);
  }, []);
  return (
    <div className="flex flex-col justify-center items-center w-full space-y-10">
      <div className="text-5xl text-white font-unbounded">
        Our Exclusive Blogs
      </div>
      <div className="pt-20 grid grid-cols-3 gap-8 w-full">
        {blog.map((element, index) => (
          <div
            key={index}
            className="h-[400px] outline outline-1 outline-white/10 rounded-2xl group relative cursor-none"
            onMouseEnter={() => setCursor(true)}
            onMouseLeave={() => setCursor(false)}
          >
            <div className="absolute inset-0 w-full group-hover:bg-gray-300 rounded-2xl pointer-events-none">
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
