import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { iconForMapConfig } from "./EthiopostConfig";
const EthioPostLocation = () => {
    const svgIcon = iconForMapConfig;
    return (
        <MapContainer
            zoom={14}
            style={{ height: `500px`, width: "100%" }}
            center={[9.020746675359119, 38.75283840374535]}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            />
            <Marker
                icon={svgIcon}
                position={[9.020757271496628, 38.75285986141512]}
            >
                <Popup>
                    <p className='uppercase'>Ethiopost Headquarters</p>
                </Popup>
            </Marker>
            {/* use this if there needs to be multiple print locations */}
            {/* {EthioPostLocationsConfig.map((locationDet) => (
                <Marker
                    key={locationDet.latitude + locationDet.longitude}
                    icon={svgIcon}
                    position={[locationDet.latitude, locationDet.longitude]}
                >
                    {locationDet.details ? (
                        <Popup>{locationDet.details}</Popup>
                    ) : null}
                </Marker>
            ))} */}
        </MapContainer>
    );
};

export default EthioPostLocation;
