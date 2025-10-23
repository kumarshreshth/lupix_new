import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Star({ rating }) {
  const star = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating)
      star.push(
        <FontAwesomeIcon
          icon={faStar}
          key={i}
          className="text-yellow-500 text-xs"
        />
      );
  }
  return <div className="flex space-x-1">{star}</div>;
}

export default Star;
