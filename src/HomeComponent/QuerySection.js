import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function QuerySection() {
  const [indexes, setIndexes] = useState([]);
  const QNA = [
    {
      question: "What is SEO and why is it important?",
      answer:
        "SEO, or Search Engine Optimization, is the process of optimizing a website to improve its visibility and ranking on search engine results pages (SERPs). It's important because it helps businesses attract organic traffic, increase their online visibility, and ultimately drive more leads and conversions.",
    },
    {
      question: "How does Lupix handle Social Media Management?",
      answer:
        "We create custom content calendars, design engaging posts and reels, manage daily interactions with your audience, and analyze performance metrics to optimize your social media growth.",
    },
    {
      question: "Do you run paid advertising campaigns?",
      answer:
        "Absolutely! We specialize in both Meta (Facebook & Instagram) Ads and Google Ads. We handle everything from audience targeting and creative development to budget optimization and reporting.",
    },
    {
      question: "Can you design a website for my business?",
      answer:
        "Yes! We design modern, responsive websites tailored to your brand's needs. Whether you want a sleek portfolio, an e-commerce store, or a custom website, our team can help bring your vision to life.",
    },
    {
      question: "Do you provide photography and video services?",
      answer:
        "Yes, we offer professional product photography and videography services. We create high-quality images and engaging videos perfect for websites, social media, and advertising.",
    },
    {
      question: "What industries do you specialize in?",
      answer:
        "We've worked across various industries, including FMCG, fashion, e-commerce, beauty, tech, and more. Our team adapts strategies to fit your industry and target audience.",
    },
    {
      question: "Do you offer custom packages?",
      answer:
        "Yes! We believe every business is unique. We're happy to create a customized package that fits your goals and budget.",
    },
  ];
  return (
    <div className="mt-40 px-20 w-full">
      <div className="flex flex-col justify-center items-center space-y-10">
        <div className="space-y-4 text-center">
          <div className="bg-white/10 text-orange-500 px-4 py-2 inline-block rounded-2xl text-xs font-unbounded">
            FREQUENTLY ASKED QUESTION
          </div>
          <div className="flex flex-col space-y-2 text-white font-unbounded">
            <div className="text-5xl">Got Questions?</div>
            <div className="text-5xl">We've Got Answers!</div>
          </div>
        </div>
        <div className="w-11/12 flex flex-col space-y-4">
          {QNA.map((element, index) => (
            <div
              key={index}
              className="flex flex-col space-y-8 bg-white/10 px-6 py-4 rounded-3xl cursor-pointer hover:bg-white/20 transition-colors duration-1000"
              onClick={() => {
                if (!indexes.includes(index)) {
                  setIndexes([...indexes, index]);
                } else {
                  setIndexes(indexes.filter((item) => item !== index));
                }
              }}
            >
              <div className="flex justify-between items-center">
                <div className="text-white text-xl">{element.question}</div>
                <FontAwesomeIcon
                  icon={indexes.includes(index) ? faAngleUp : faAngleDown}
                  className="bg-orange-500 px-2 py-3 rounded-xl"
                />
              </div>

              <div
                className={`px-10 py-4 text-gray-400 ${
                  indexes.includes(index) ? "" : "hidden"
                }`}
              >
                {element.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuerySection;
