import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import {
  faChartLine,
  faHandsHelping,
  faMessage,
  faPager,
  faTools,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import Brand from "../component/Brand";
import ServiceElement from "../component/ServiceElement";

function ServiceSection() {
  const serviceList = [
    {
      icon: faGoogle,
      heading: "Google/Meta ads",
      info: "We've got you covered! Our Social Media Management services handle everything—from eye-catching posts to replying to your followers—so you can focus on your business. Let's keep your brand active, engaging, and loved by your audience!",
    },

    {
      icon: faMessage,
      heading: "Product Photography & videography",
      info: "Your products deserve the spotlight! Our Product Photography & Videography services transform ordinary items into irresistible visuals. Perfect for social media, websites, and ads — we make sure every shot tells your brand's story beautifully. Let's create magic together!",
    },

    {
      icon: faPager,
      heading: "Web Design",
      info: "We're here to help! Our Website Design services turn your ideas into a beautiful, functional website that captures attention and keeps customers coming back. From sleek designs to smooth user experiences, we've got you covered!",
    },

    {
      icon: faInstagram,
      heading: "Social Media Marketing",
      info: "We've got you covered! Our Social Media Management services handle everything—from eye-catching posts to replying to your followers—so you can focus on your business. Let's keep your brand active, engaging, and loved by your audience!",
    },
  ];

  const iconList = [
    "./brand1.png",
    "./brand2.png",
    "./brand3.png",
    "./brand4.png",
    "./brand5.png",
  ];

  return (
    <div>
      <div className="px-20 mt-40 w-full h-full">
        <div className="flex items-center space-x-10">
          <div className="bg-white/20 rounded-full px-2 py-1 text-orange-500 font-semibold">
            SERVICES
          </div>
          <div className="font-unbounded text-white text-4xl">
            What we are offering
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4">
          {serviceList.map((element, index) => (
            <ServiceElement key={index} data={element} />
          ))}
        </div>

        <div className="mt-40 w-full">
          <div className="text-center space-y-20">
            <div className="text-center space-y-4">
              <div className="bg-white/10 px-2 py-1 text-orange-500 rounded-xl font-semibold inline-block">
                BRANDS COLLABRATIONS
              </div>
              <div className="text-white text-4xl font-unbounded">
                Brands that trust us
              </div>
            </div>

            <div className="flex justify-center items-center w-full">
              <div className="w-11/12 overflow-hidden outline outline-1 outline-white/40 rounded-xl">
                <div className="w-[fit-content] h-[fit-content]">
                  <div className="flex flex-row space-x-1 animate-marquee_brand">
                    <div className="flex space-x-1 items-center">
                      {iconList.map((path, index) => (
                        <Brand key={index} path={path} />
                      ))}
                    </div>
                    <div className="flex space-x-1 items-center">
                      {iconList.map((path, index) => (
                        <Brand key={`dulipcate1-${index}`} path={path} />
                      ))}
                    </div>
                    <div className="flex space-x-1 items-center">
                      {iconList.map((path, index) => (
                        <Brand key={`dulipcate2-${index}`} path={path} />
                      ))}
                    </div>
                    <div className="flex space-x-1 items-center">
                      {iconList.map((path, index) => (
                        <Brand key={`dulipcate3-${index}`} path={path} />
                      ))}
                    </div>
                    <div className="flex space-x-1 items-center">
                      {iconList.map((path, index) => (
                        <Brand key={`dulipcate4-${index}`} path={path} />
                      ))}
                    </div>
                    <div className="flex space-x-1 items-center">
                      {iconList.map((path, index) => (
                        <Brand key={`dulipcate5-${index}`} path={path} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-full mt-20 relative">
        <img src="./img3.jpg" className="w-full" alt="img3" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-orange-500/70 to-black/90">
          <div className="flex justify-center items-center mt-10">
            <div className="flex flex-wrap justify-center items-center -space-x-4 mt-10">
              {[
                { number: "5+", text: "Years of Experience" },
                { number: "50+", text: "Successful Projects" },
                { number: "10+", text: "Happy Clients" },
                { number: "50+", text: "Five Star Reviews" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center justify-center w-52 h-52 rounded-full py-4 bg-white/20 ${
                    index % 2 === 0 ? "animate-bounce" : ""
                  }`}
                >
                  <span className="text-white text-5xl font-unbounded font-semibold">
                    {item.number}
                  </span>
                  <span className="text-lg text-white text-center whitespace-nowrap">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 w-full mt-20">
            {[
              {
                icon: faTools,
                heading: "Custom-Tailored Solutions",
                info: " Results That Matter We focus on real growth, from increased engagement to lead generation and conversions.",
              },
              {
                icon: faChartLine,
                heading: "Results-Driven Strategies",
                info: "We offer personalized solutions tailored to your specific goals, audience, and industry.",
              },
              {
                icon: faHandsHelping,
                heading: "End-to-End Support",
                info: "We don't just execute campaigns; we work as an extension of your team, guiding you through every step of your digital journey.",
              },
            ].map((element, index) => (
              <div
                key={index}
                className="text-center space-y-4 px-4 py-4 bg-black/50 backdrop-blur-sm rounded-xl"
              >
                <div className="px-2 py-2 outline outline-1 outline-orange-500 text-orange-500 inline-block rounded-xl">
                  <FontAwesomeIcon icon={element.icon} className="w-10 h-10" />
                </div>
                <div className="font-semibold font-unbounded text-xl text-white">
                  {element.heading}
                </div>
                <div className="text-gray-300">{element.info}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceSection;
