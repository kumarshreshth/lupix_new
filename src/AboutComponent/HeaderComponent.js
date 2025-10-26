import { useState } from "react";

function HeaderComponent() {
  const data = [
    {
      heading: "01. Our History",
      info: "Founded in 2024 by digital marketing enthusiasts Harsh Singh and Vidhi Hasija, Lupix began as a boutique digital agency dedicated to helping businesses stand out in the crowded online space. Starting with a small but passionate team, Lupix quickly made a name for itself through innovative strategies, eye-catching creatives, and a relentless focus on client success.| By 2025, Lupix had expanded its services and reach, collaborating with clients across various industries — from vibrant startups to established brands in sectors like e-commerce, manufacturing, lifestyle, and more. The team grew into a diverse group of talented professionals skilled in social media management, ad campaigns, website development, SEO, and creative content production. | Though still young, Lupix prides itself on delivering personalized service and big-agency results. Every project reflects our belief that creativity and data-driven strategies go hand in hand to drive real business growth. As we look to the future, Lupix remains committed to pushing creative boundaries, embracing innovation, and helping brands make their mark in the ever-evolving digital landscape.",
    },
    {
      heading: "02. Our Mission",
      info: "At Lupix, our mission is to help businesses shine in the digital world through innovative strategies, creative storytelling, and solutions tailored to their unique goals. | We strive to be trusted partners who deliver measurable results and exceptional experiences that fuel growth, build strong connections, and exceed expectations.| With integrity, creativity, and an unwavering passion for excellence, we're dedicated to transforming ideas into impactful digital realities — shaping a vibrant future for our clients and the communities they serve.",
    },
    {
      heading: "03. Our Vision",
      info: "At Lupix, our vision is to become a leading force in redefining the digital marketing landscape, transforming how brands connect, engage, and grow online. | We aspire to be recognized globally for our creative innovation, personalized solutions, and unwavering dedication to delivering outstanding results for our clients. | Through continuous learning, collaboration, and a commitment to excellence, we aim to empower businesses of all sizes to thrive and leave a lasting impact in the ever-evolving digital world.",
    },
  ];

  const [clicked, setClicked] = useState(Array(data.length).fill(false));

  const handleClick = (index) => {
    const newArray = [...clicked];
    newArray[index] = !newArray[index];
    setClicked(newArray);
  };

  return (
    <div>
      <div className="w-full h-[450px] relative">
        <img className="w-full h-full object-cover" src="./img5.png" alt="bg" />
        <div className="absolute inset-0 w-full h-full flex justify-center items-end">
          <div className="text-6xl text-white font-unbounded w-2/3 text-center bg-black/70">
            Hey There! Welcome to{" "}
            <span className="text-orange-500">LUPIX!</span>
          </div>
        </div>
      </div>

      <div className="pt-28 space-y-10">
        <div className="flex items-center space-x-10">
          <div className="bg-white/10 px-3 py-2 rounded-2xl">
            <div className="text-xs text-orange-500 font-unbounded">
              WHO WE ARE
            </div>
          </div>
          <div className="text-white text-4xl font-unbounded">
            About our Company
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="text-3xl text-gray-300 space-y-10 sticky top-32 self-start">
            <p>
              Let's get acquainted! We're not your typical digital marketing
              agency — we're a team of passionate creators who live and breathe
              creativity, innovation, and all things digital.
            </p>
            <p>
              At Lupix, we're on a mission to transform your brand's vision into
              reality, one pixel and one strategy at a time. We're a pack of
              tech-savvy strategists, design aficionados, and social media
              enthusiasts who believe digital marketing should be more than just
              business — it should be engaging, inspiring, and undeniably
              impactful. From stunning visuals and high-converting ad campaigns
              to cutting-edge websites and compelling content, we craft digital
              experiences that make brands unforgettable.
            </p>
            <p>
              Partner with us and let's create something extraordinary together!
            </p>
          </div>
          <div className="flex flex-col space-y-4 sticky top-32 self-start">
            {data.map((element, index) => (
              <div
                key={index}
                className="flex flex-col bg-white/10 rounded-2xl px-4 py-4 group hover:cursor-pointer"
                onClick={() => handleClick(index)}
              >
                <div className="flex flex-row justify-between items-center font-unbounded">
                  <div
                    className={`text-lg group-hover:text-orange-500 group-hover:px-8 transition-all duration-500 ${
                      clicked[index] ? "text-orange-500" : "text-white"
                    }`}
                  >
                    {element.heading}
                  </div>
                  <div
                    className={`text-xl px-3 py-1 rounded-xl transition-all duration-500 ${
                      clicked[index]
                        ? "-rotate-45 bg-orange-500 text-black"
                        : "rotate-0 text-white bg-white/20 group-hover:bg-orange-500 group-hover:text-black"
                    }`}
                  >
                    +
                  </div>
                </div>
                <div
                  className={`${clicked[index] ? "flex pt-8 pb-4" : "hidden"}`}
                >
                  <div className="flex flex-col space-y-4 px-2 text-white">
                    {element.info.split("|").map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeaderComponent;
