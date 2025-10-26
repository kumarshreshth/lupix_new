import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Brand from "../component/Brand";
import { faReact } from "@fortawesome/free-brands-svg-icons";

function MiddleComponent() {
  const brandList = [
    "./meta.png",
    "./ps.png",
    "./word.png",
    "./canva.png",
    "./framer.webp",
    "./ae.png",
  ];

  const founder = [
    {
      heading:
        "Harsh Singh is the visionary behind Lupix. With a passion for digital marketing and creative strategy, he leads the agency with a focus on innovation, results, and building strong client relationships. His drive and expertise continue to shape Lupix's growth and success.",
      name: "HARSH",
      surname: "SINGH",
      photo: "./img6.png",
      description:
        "Harsh Singh is the driving force behind Lupix. With years of experience in digital marketing, Harsh's passion for innovation and dedication to client success have been the cornerstone of the agency's growth. | His strategic vision and hands-on approach have positioned Lupix as a rising player in the industry, while his commitment to transparency and integrity sets the tone for the entire team. As a respected leader and mentor, Harsh inspires those around him to exceed expectations and deliver exceptional results for clients every day.",
      quality: [
        "Visionary Thinker",
        "Empathetic Leader",
        "Creative Problem-Solver",
        "Passionate Mentor",
      ],
    },

    {
      heading:
        "Vidhi Hasija co-founded Lupix with a flair for creativity and a keen understanding of digital trends. Her talent for storytelling and design fuels the agency's unique approach. Vidhi's dedication and vision help brands shine brightly in the digital world.",
      name: "VIDHI",
      surname: "HASIJA",
      photo: "./img7.png",
      description:
        "Vidhi Hasija is the creative spirit behind Lupix. With a strong background in digital marketing and design, Vidhi's passion for storytelling and innovation has been key to shaping the agency's unique identity. | Her visionary thinking and meticulous attention to detail drive Lupix's creative excellence, while her collaborative and client-focused approach ensures every project makes a lasting impact. As an inspiring leader and mentor, Vidhi empowers the team to push boundaries and craft exceptional digital experiences for clients every day.",
      quality: [
        "Curious explorer",
        "Strategic Insight",
        "Natural Collaborator",
        "Leader",
      ],
    },
  ];
  return (
    <div className="w-full pt-40">
      <div className="flex flex-col space-y-6 justify-between items-center">
        <div className="px-2 py-2 text-xs rounded-2xl text-orange-500 bg-white/10 font-unbounded">
          Brands
        </div>
        <div className="text-4xl font-unbounded text-white">
          SOFTWARE WE USE
        </div>
      </div>

      <div className="w-full h-full pt-8">
        <div className="flex flex-col space-y-8 w-full overflow-hidden">
          <div className="flex flex-row space-x-4 w-full animate-marquee_software">
            <div className="flex flex-row space-x-4">
              {brandList.map((path, index) => (
                <Brand key={index} path={path} />
              ))}
            </div>
            <div className="flex flex-row space-x-4">
              {brandList.map((path, index) => (
                <Brand key={index} path={path} />
              ))}
            </div>
            <div className="flex flex-row space-x-4">
              {brandList.map((path, index) => (
                <Brand key={index} path={path} />
              ))}
            </div>
          </div>
          <div className="flex flex-row space-x-4 w-full animate-marquee_software [animation-direction:reverse]">
            <div className="flex flex-row space-x-4">
              {brandList.map((path, index) => (
                <Brand key={index} path={path} />
              ))}
            </div>
            <div className="flex flex-row space-x-4">
              {brandList.map((path, index) => (
                <Brand key={index} path={path} />
              ))}
            </div>
            <div className="flex flex-row space-x-4">
              {brandList.map((path, index) => (
                <Brand key={index} path={path} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full pt-40">
        <div className="flex flex-row items-center space-x-8">
          <div className="text-orange-500 px-3 py-2 text-xs font-unbounded bg-white/10 rounded-2xl">
            ABOUT FOUNDER
          </div>
          <div className="text-white text-4xl font-unbounded">
            Meet The Founder
          </div>
        </div>

        {founder.map((item, index) => (
          <div key={index} className="pt-20 space-y-8">
            <div className="text-3xl text-gray-400">{item.heading}</div>

            <div className="grid grid-cols-2 gap-2 w-full">
              <div className="relative flex justify-center items-center px-10 py-10 w-full h-full">
                <img
                  className="w-[400px] h-[500px] z-10 grayscale"
                  src={item.photo}
                  alt="profile"
                />

                <div className="absolute left-[138px] top-40 h-2/3 w-3/5 bg-gradient-to-b from-orange-500 to-black rounded-t-full z-0"></div>

                <div className="absolute left-[138px] bottom-5 z-20">
                  <div className="flex flex-col justify-end text-4xl font-unbounded font-bold -space-y-2">
                    <div className="text-orange-500">{item.name}</div>
                    <div className="text-white">{item.surname}</div>
                  </div>
                </div>
              </div>
              <div className="w-full space-y-4 sticky top-20 self-start">
                <div className="text-base text-white py-8 space-y-2">
                  {item.description.split("|").map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  {item.quality.map((item, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 bg-white/10 text-white rounded-2xl"
                    >
                      <FontAwesomeIcon
                        icon={faReact}
                        className="text-orange-500"
                      />{" "}
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MiddleComponent;
