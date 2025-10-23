import ReviewCard from "../component/ReviewCard";

function Review() {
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
    <div className="flex flex-col space-y-20">
      <div className="w-full py-10 text-center">
        <div className="text-white text-6xl font-unbounded">
          <p>Check Our Works With</p> <p>Real Result</p>
        </div>
      </div>
      <div className="w-full grid grid-cols-2 gap-4">
        {reviewList.map((element, index) => (
          <ReviewCard
            key={index}
            data={element}
            styling="outline-none bg-white/10"
          />
        ))}
      </div>
    </div>
  );
}

export default Review;
