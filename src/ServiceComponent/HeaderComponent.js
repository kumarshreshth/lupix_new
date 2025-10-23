import { faGoogle, faInstagram } from "@fortawesome/free-brands-svg-icons";
import ServiceElement from "../component/ServiceElement";
import {
  faBriefcase,
  faClipboardCheck,
  faHeadphones,
  faMessage,
  faPager,
  faUser,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function HeaderComponent() {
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

  const facilities = [
    {
      icon: faWrench,
      heading: "Custom-Tailored Solutions",
      info: "We have built a reputation as a trusted and reliable partner in achieving business success.",
    },
    {
      icon: faClipboardCheck,
      heading: "Tailored Solutions",
      info: "We offer personalized solutions tailored to your specific goals, audience, and industry.",
    },
    {
      icon: faUser,
      heading: "Client-Centric Focus",
      info: "Your success is our priority. We prioritize understanding your business goals.",
    },
    {
      icon: faMessage,
      heading: "Transparent Communication",
      info: "We believe in open and honest communication every step of the way.",
    },
    {
      icon: faHeadphones,
      heading: "Dedicated Support",
      info: "Your success is our priority, and we're here to support you every step of the way.",
    },
    {
      icon: faBriefcase,
      heading: "Expertise Across Industries",
      info: "Our team has extensive experience working across various industries.",
    },
  ];
  return (
    <div className="w-full space-y-12">
      <div className="text-center py-10 text-white text-6xl font-unbounded">
        <p>Discover</p>
        <p>Our Services</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {serviceList.map((element, index) => (
          <ServiceElement key={index} data={element} />
        ))}
      </div>
      <div className="mt-40 py-4 px-4 w-full">
        <div className="flex flex-col py-8 items-center justify-center">
          <div className="px-4 py-4 bg-white/10 text-orange-500 text-xs rounded-3xl">
            WHY CHOOSE US
          </div>
          <div className="px-4 py-4 text-white text-5xl">
            Why we are your best choice
          </div>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 w-full">
          {facilities.map((element, index) => (
            <div
              key={index}
              className="flex flex-col items-center space-y-4 justify-center px-4 py-4 outline outline-1 outline-white/10 rounded-2xl"
            >
              <FontAwesomeIcon
                icon={element.icon}
                className="text-orange-500 px-4 py-4 text-2xl outline outline-1 outline-orange-500 rounded-2xl"
              />
              <div className="text-xl text-white font-unbounded whitespace-nowrap">
                {element.heading}
              </div>
              <div className="text-gray-300 text-sm text-center">
                {element.info}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HeaderComponent;
