import { useEffect, useRef, useState } from "react";

function BenefitSection() {
  const elements = [
    { text: "Customer Support", tx: "-10%", ty: "60%", rotate: -20 },
    { text: "Passion", tx: "80%", ty: "20%", rotate: 20 },
    { text: "Positive Experience", tx: "-40%", ty: "20%", rotate: -10 },
    { text: "Trustworthiness", tx: "70%", ty: "-20%", rotate: 5 },
    { text: "Customer Focus", tx: "-50%", ty: "50%", rotate: 10 },
    { text: "Long-Term Relationships", tx: "20%", ty: "-150%", rotate: 10 },
    { text: "Innovation", tx: "50%", ty: "-80%", rotate: -10 },
    { text: "Collaboration", tx: "80%", ty: "-30%", rotate: -20 },
    { text: "Personalization", tx: "-30%", ty: "-200%", rotate: 0 },
    { text: "Quality", tx: "-50%", ty: "-180%", rotate: 0 },
    { text: "Reliability", tx: "60%", ty: "-280%", rotate: 0 },
  ];
  const containerRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-20 px-20 w-full">
      <div className="flex flex-col">
        <div className="flex space-x-8 items-center text-white">
          <div className="bg-white/20 px-2 py-2 rounded-xl text-orange-500">
            WHY US
          </div>
          <div className="text-4xl font-unbounded">Our Specialities</div>
        </div>
        <div className="flex justify-end w-full">
          <div className="w-1/2 px-2 py-2">
            <div className="text-gray-400">
              Our top-notch digital marketing agency not only delivers
              impressive results but also dazzles our clients with remarkable
              statistics. We pride ourselves on our ability to amaze customers
              with tangible outcomes and eye-catching figures.
            </div>
          </div>
        </div>
        <div className="mt-20 w-full h-[800px] space-y-4">
          <div className="flex flex-row space-x-4 w-full h-1/2">
            <div className="w-2/3 bg-gradient-to-tr from-black via-orange-500/40 to-orange-600 rounded-2xl">
              <div className="flex flex-col space-y-4 justify-end h-full w-full px-4 py-4">
                <div className="space-y-4 w-[fit-content] text-white font-unbounded">
                  <div className="text-6xl text-right">200%</div>
                  <div className="text-xl">AVERAGE TRAFFIC INCREASE</div>
                </div>
                <div className="text-base text-gray-400">
                  Clients choose to stay with us over the long run due to the
                  exceptional results we deliver and the strong relationships we
                  build.
                </div>
              </div>
            </div>
            <div className="w-1/3 bg-white/20 rounded-2xl px-4 py-4">
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-4 text-white font-unbounded">
                  <div className="text-6xl">₹50K</div>
                  <div className="text-xl">REVENUE GENERATED</div>
                </div>
                <div className="text-gray-400 text-base">
                  We help generated ₹50K revenue for our clients around the
                  globe
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row space-x-4 w-full h-1/2">
            <div className="w-1/2 rounded-2xl overflow-hidden relative">
              <img
                src="./img4.jpg"
                alt="bg-image"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] rounded-full backdrop-blur-xl overflow-hidden">
                <div
                  className="flex flex-col items-center justify-center"
                  ref={containerRef}
                >
                  {elements.map((el, i) => (
                    <div
                      key={i}
                      className={`bg-orange-500 px-4 py-2 rounded-xl ${
                        show ? "animate-fallIn" : ""
                      }`}
                      style={{
                        "--tx": el.tx,
                        "--ty": el.ty,
                        "--rotate": `${el.rotate}deg`,
                        transform: "translateY(300px)",
                        animationDelay: `${i * 0.1}s`,
                      }}
                    >
                      ✦ {el.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-1/2 bg-orange-500 rounded-2xl">
              <div className="flex h-full flex-col justify-between font-unbounded px-4 py-4">
                <div className="w-full text-right">
                  <div className="text-2xl">ENCHANCED BRAND VISIBLITY</div>
                  <div className="text-6xl">80%</div>
                </div>
                <div className="text-base">
                  Our agency developed a content marketing plan for a client,
                  resulting in a significant increase in brand visibility and
                  recognition. As a result, the client experienced a 80%
                  increase in website traffic within six months.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitSection;
