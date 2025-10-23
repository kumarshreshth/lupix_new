import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import icon from "../assets/locationpin.png";

function Map() {
  const position = [28.35878, 77.07737];
  const faIcon = L.icon({
    iconUrl: icon,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });
  return (
    <MapContainer
      className="h-full w-full rounded-3xl"
      center={position}
      zoom={17}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
      />
      <Marker position={position} icon={faIcon}>
        <Popup>Lupix Office</Popup>
      </Marker>
    </MapContainer>
  );
}

export default Map;
