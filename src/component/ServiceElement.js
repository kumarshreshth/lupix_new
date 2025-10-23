import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function ServiceElement({ data }) {
  return (
    <div className="space-y-6 px-4 py-4 bg-white/10 text-white rounded-3xl group cursor-pointer">
      <div className="space-y-4">
        <FontAwesomeIcon
          icon={data.icon}
          className="bg-white/10 rounded-2xl px-2 py-2 text-3xl text-orange-500"
        />
        <div className="text-4xl">{data.heading}</div>
      </div>

      <div className="text-gray-400 line-clamp-3">{data.info}</div>

      <div className="space-x-6">
        <span className="font-unbounded text-sm">LEARN MORE</span>
        <span className="bg-white/10 px-1 py-1 rounded-full group-hover:bg-orange-500 transition-color duration-700">
          <FontAwesomeIcon
            icon={faArrowRight}
            className="-rotate-45 group-hover:rotate-0
                  transition-transform duration-700"
          />
        </span>
      </div>
    </div>
  );
}

export default ServiceElement;
