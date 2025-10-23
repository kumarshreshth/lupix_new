import Star from "./Star.js";

function ReviewCard({ data, styling }) {
  return (
    <div
      className={`px-4 py-4 space-y-4 rounded-xl backdrop-blur-sm break-words ${styling}`}
    >
      <Star rating={data.rating} />
      <p className="text-gray-300 text-lg">{data.review}</p>
      <hr className="w-11/12 border-t border-white/30 mx-auto" />
      <div className="flex space-x-5 items-center">
        <img
          src="/person.png"
          alt="person"
          className="bg-white w-10 h-10 rounded-full object-cover"
        />
        <div className="space-y-1 text-gray-200 text-sm">
          <div className="font-semibold">{data.info.name}</div>
          <div className="text-gray-400">{data.info.entreprise}</div>
        </div>
      </div>
    </div>
  );
}

export default ReviewCard;
