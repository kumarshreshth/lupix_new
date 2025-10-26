import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function Footer() {
  const info = [
    {
      icon: faEnvelope,
      data: "lupix.marketing@gmail.com",
    },
    {
      icon: faPhone,
      data: "+91 - 8700 225266",
    },
    {
      icon: faLocationDot,
      data: "1260,b marutikunj sohna road gurugram",
    },
  ];

  const tab = [
    {
      heading: "Menu",
      tabs: ["Home", "About", "Services", "Review", "Contact"],
    },
    {
      heading: "Services",
      tabs: [
        "SEO",
        "Google/Meta Ads",
        "Website Design",
        "Social Media Marketing",
      ],
    },
    {
      heading: "Other Pages",
      tabs: ["License"],
    },
  ];

  const socialIcon = [faInstagram, faFacebook, faLinkedin, faTwitter];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="mt-40 px-20">
      <div className="grid grid-cols-2 items-center gap-8">
        <div className="flex flex-col -space-y-4 text-9xl font-unbounded">
          <div className="text-white">Let's</div>
          <div className="text-orange-500">Talk!</div>
        </div>
        <div className="px-4 py-4 bg-white/10 rounded-3xl">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-center items-center space-y-4 text-gray-600"
            autoComplete="off"
          >
            <div className="flex flex-col space-y-2 w-full">
              <label htmlFor="name" className="text-gray-400">
                Name
              </label>
              <input
                name="name"
                id="name"
                className="text-gray-400 bg-white/10 rounded-xl py-2 px-2 outline-none"
                placeholder="Enter your name"
                onChange={handleChange}
                value={formData.name}
              />
            </div>

            <div className="flex flex-col space-y-2 w-full">
              <label htmlFor="email" className="text-gray-400">
                Email
              </label>
              <input
                name="email"
                id="email"
                className="text-gray-400 bg-white/10 rounded-xl py-2 px-2 outline-none"
                placeholder="Enter your mail"
                onChange={handleChange}
                value={formData.email}
              />
            </div>

            <div className="flex flex-col space-y-2 w-full">
              <label htmlFor="message" className="text-gray-400">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                className="text-gray-400 bg-white/10 rounded-xl py-2 px-2 outline-none resize-none overflow-hidden"
                placeholder="Write your message"
                rows="5"
                onChange={handleChange}
                value={formData.message}
              />
            </div>

            <div className="w-full font-unbounded">
              <button
                type="submit"
                className="bg-orange-500 text-center py-2 w-full rounded-2xl text-black hover:bg-white transition-colors duration-500"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="flex flex-row justify-between w-full bg-white/10 rounded-2xl px-4 py-4 mt-10">
        <div className="flex flex-col space-y-4 w-2/5">
          {info.map((element, index) => (
            <div
              key={index}
              className="flex flex-col space-y-2 py-4 px-4 bg-white/10 rounded-2xl"
            >
              <FontAwesomeIcon
                icon={element.icon}
                className="text-orange-500 text-2xl"
              />
              <div className="text-white text-lg cursor-pointer hover:text-orange-500 hover:underline">
                {element.data}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8">
          {tab.map((element, index) => (
            <div key={index} className="flex flex-col space-y-6">
              <div className="text-orange-500 font-unbounded">
                {element.heading}
              </div>
              {element.tabs.map((content, index) => (
                <ul
                  key={index}
                  className="text-white space-y-4 cursor-pointer hover:underline"
                >
                  <li>{content}</li>
                </ul>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 w-full bg-white/10 py-8 rounded-2xl">
        <div className="flex flex-col justify-center items-center space-y-6">
          <div className="text-orange-500 font-unbounded">Follow us:</div>
          <div className="flex justify-center items-center space-x-4">
            {socialIcon.map((element, index) => (
              <div
                key={index}
                className="px-2 py-2 rounded-xl outline outline-1 outline-white hover:bg-orange-500 transition-colors duration-500 hover:outline-none text-white hover:text-black cursor-pointer"
              >
                <FontAwesomeIcon icon={element} className="text-2xl" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 pb-10">
        <hr className="w-full text-white h-1" />
        <div className="w-full text-right">
          <div className="text-white text-xs">
            ©TERMS AND CONDITION by LUPIXHQ
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
