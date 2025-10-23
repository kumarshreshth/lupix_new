import ReviewCard from "../component/ReviewCard";

function TestimonialSection() {
  const reviewList = [
    {
      rating: 4,
      review:
        "Working with Lupix has been a game-changer for our brand. Their team understood our vision from day one and crafted a strategy that boosted our online visibility, engagement, and sales.",
      info: { photo: "", name: "1.John Doe", entreprise: "TechCorp" },
    },
    {
      rating: 5,
      review:
        "From content creation to ad campaigns, everything was executed with creativity and precision. We saw real results - more leads, better conversions, and a strong brand presence.",
      info: { photo: "", name: "2.Sarah Lee", entreprise: "DesignPro" },
    },
    {
      rating: 4,
      review:
        "Highly recommended to anyone looking to grow their business digitally!",
      info: { photo: "", name: "3.Arjun Mehta", entreprise: "PixelWorks" },
    },
    {
      rating: 5,
      review:
        "From content creation to ad campaigns, everything was executed with creativity and precision. We saw real results - more leads, better conversions, and a strong brand presence.",
      info: { photo: "", name: "4.Sarah Lee", entreprise: "DesignPro" },
    },
    {
      rating: 4,
      review:
        "Working with Lupix has been a game-changer for our brand. Their team understood our vision from day one and crafted a strategy that boosted our online visibility, engagement, and sales.",
      info: { photo: "", name: "5.John Doe", entreprise: "TechCorp" },
    },
  ];

  return (
    <div className="relative w-full h-[700px]">
      <div className="text-center font-unbounded text-[150px] tracking-widest text-gray-400">
        TESTIMONIAL
      </div>

      <div className="absolute inset-0 w-full flex justify-center z-20">
        <div className="w-full h-44 bg-gradient-to-b from-black via-black/70 to-black/10"></div>
      </div>

      <div className="absolute bottom-0 w-full flex justify-center z-20">
        <div className="w-full h-44 bg-gradient-to-t from-black via-black/70 to-black/10"></div>
      </div>

      <div className="absolute inset-0 flex justify-center overflow-hidden z-10">
        <div className="flex flex-col w-1/2 animate-upwards h-[fit-content] space-y-8 relative">
          <div className="flex flex-col space-y-8">
            {reviewList.map((element, index) => (
              <ReviewCard
                key={index}
                data={element}
                styling="outline outline-1 outline-white  bg-black/30"
              />
            ))}
          </div>
          <div className="flex flex-col space-y-8">
            {reviewList.map((element, index) => (
              <ReviewCard
                key={`duplicate-${index}`}
                data={element}
                styling="outline outline-1 outline-white  bg-black/30"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestimonialSection;
