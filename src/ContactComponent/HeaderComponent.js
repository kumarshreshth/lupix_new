import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import Map from "../component/Map";
import Footer from "../component/Footer.js";

function HeaderComponent() {
  const details = [
    {
      heading: "Hotline:",
      info: "+91-8700225266",
    },
    {
      heading: "Address:",
      info: "1260 , B maruti Kunj , sohna road gurugram",
    },
    {
      heading: "Email",
      info: "Lupix.marketing@gmail.com",
    },
  ];
  const icons = [faFacebook, faInstagram, faTwitter, faLinkedin];
  return (
    <div className="flex flex-col space-y-20">
      <div className="flex flex-col space-y-10 w-full px-20">
        <div className="flex justify-center items-center px-10 py-10">
          <div className="text-white font-unbounded text-6xl">
            Let's Work Together
          </div>
        </div>

        <div className="flex flex-col px-4 py-4 space-y-6 w-full bg-white/10 rounded-2xl h-[1000px]">
          <div className="flex flex-row space-x-6 h-1/4 w-full">
            {details.map((element, index) => (
              <div className="flex flex-col px-4 py-4 space-y-4 bg-white/10 rounded-2xl w-1/3">
                <div className="text-white font-unbounded">
                  {element.heading}
                </div>
                <div className="text-white font-unbounded text-xl">
                  {element.info}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-row space-x-6 h-1/4 w-full">
            <div className="flex flex-col px-4 py-4 space-y-4 bg-white/10 rounded-2xl w-2/3">
              <div className="text-white font-unbounded">Opening Hours:</div>
              <div className="text-white font-unbounded text-xl">
                MON TO FRI: 9.00 AM - 8.30 PM
              </div>
              <div className="text-white font-unbounded text-xl">
                SAT: 10.00 AM - 6.30 PM
              </div>
              <div className="text-white font-unbounded text-xl">
                SUN: CLOSED
              </div>
            </div>

            <div className="flex flex-col px-4 py-4 space-y-4 bg-white/10 rounded-2xl w-1/3">
              <div className="text-white font-unbounded">Follow Us:</div>
              <div className="flex flex-row space-x-2">
                {icons.map((icon, index) => (
                  <div key={index} className="group">
                    <div className="px-2 py-2 outline outline-1 outline-white rounded-xl group-hover:outline-none group-hover:bg-orange-500 transition-colors duration-500 cursor-pointer">
                      <FontAwesomeIcon
                        icon={icon}
                        className="text-orange-500 text-2xl group-hover:text-black transition-colors duration-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="h-1/2 w-full">
            <Map />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default HeaderComponent;
