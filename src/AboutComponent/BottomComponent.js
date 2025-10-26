import { useEffect, useRef, useState } from "react";

function BottomComponent() {
  const refs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [glow, setGlow] = useState([false, false, false, false]);

  useEffect(() => {
    const handleScroll = () => {
      const half = window.innerHeight / 2;

      const newGlow = refs.map((ref) => {
        if (!ref.current) return false;
        const rect = ref.current.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const elementMid = elementTop - half + 160;

        return window.scrollY > elementMid;
      });

      setGlow(newGlow);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pt-40 w-full flex flex-col justify-center">
      <div className="text-center space-y-4">
        <div className="px-4 py-3 bg-white/10 text-orange-500 rounded-2xl inline-block">
          HOW WE WORK
        </div>
        <div className="text-white font-unbounded text-4xl">
          Our Four Stage Process
        </div>
      </div>

      <div className="pt-28 flex justify-center items-center">
        <div className="w-11/12 flex flex-col space-y-4">
          {["01", "02", "03", "04"].map((num, i) => (
            <div key={i} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col justify-end items-center space-y-4 relative">
                <div
                  ref={refs[i]}
                  className={`absolute z-10 top-0 text-7xl font-unbounded bg-black transition-all duration-300 ${
                    glow[i] ? "text-orange-500" : "text-orange-500/10"
                  }`}
                  style={{
                    textShadow: glow[i]
                      ? "0px 0px 40px rgb(249,115,21)"
                      : "none",
                  }}
                >
                  {num}
                </div>
                {i < 3 && (
                  <div className="w-[3px] h-[450px] bg-white/10 relative">
                    <div className="w-[3px] h-[50px] flex justify-center bg-gradient-to-t from-orange-500 via-orange-700 to-black/10 sticky self-center top-40"></div>
                  </div>
                )}
              </div>

              <div
                className={`px-6 py-4 flex flex-col space-y-4 bg-white/10 h-[fit-content] rounded-2xl transition-all duration-1000 ${
                  glow[i] ? "opacity-1" : "opacity-0"
                }`}
              >
                <div className="px-3 py-2 bg-white/10 text-orange-500 w-fit rounded-2xl text-xs font-bold">
                  STEP {num}
                </div>
                <div className="text-white text-xl font-unbounded">
                  Discovery Phase
                </div>
                <div className="text-gray-400 text-base">
                  During this initial stage, we delve deep into understanding
                  your business goals, target audience, and market landscape. We
                  conduct thorough research and analysis to identify
                  opportunities and challenges, laying the foundation for a
                  successful campaign.
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BottomComponent;
