import location_red from "../../assets/red_location.jpg";
import location_green from "../../assets/green_location.jpg";
import { useMediaQuery } from "react-responsive";
import { FaMapLocationDot } from "react-icons/fa6";
import { MapPinned } from "lucide-react";

export const EthiopiaMap = ({
    locationsList,
    currentLocation,
    handleFetchNearestLocation,
}) => {
    return (
        <MapContainer
            style={{ height: "100vh", width: "100wh" }}
            center={[9.03009244968558, 38.762053853992214]}
            zoom={7}
            scrollWheelZoom={false}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            />
            {currentLocation && (
                <Marker
                    icon={svgIcon3}
                    position={[
                        currentLocation.latitude,
                        currentLocation.longitude,
                    ]}
                >
                    <Popup autoOpen={true}>
                        <div>
                            <h3>Your Current Location</h3>
                            <p>Accuracy: {currentLocation.accuracy} meters</p>
                        </div>
                    </Popup>
                </Marker>
            )}
            {locationsList.map((location) => (
                <Marker
                    key={location.location_name}
                    icon={locationIcon}
                    title={location.location_name}
                    position={[location.longitude, location.latitude]}
                    eventHandlers={{
                        click: (e) => {
                            window.open(location.address, "_blank");
                        },
                    }}
                >
                    {/* <Popup>
              <b>{location.location_name}</b>
              <br />
              <a
                href={location.address}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps Location
              </a>
            </Popup> */}
                </Marker>
            ))}
            <LegendControl
                position='topright'
                locations={[]}
                handleFetchNearestLocation={handleFetchNearestLocation}
            />
            {/* <LegendControl2 position="bottomright" /> */}
            <ZoomControl position='bottomleft' />
        </MapContainer>
    );
};

const LegendBox = ({
    locations,
    handleFetchNearestLocation,
    closestLocations,
    handleSelectedLocation,
}) => {
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    console.log("legendbox closest", handleFetchNearestLocation);
    return (
        <>
            {closestLocations && closestLocations.length !== 0 ? (
                <div className='legend-box bg-white p-4 rounded-lg shadow-md'>
                    <h3 className='text-xl font-bold  mb-2'>
                        Closest Registration Centers to You
                    </h3>

                    <ul>
                        {isDesktopOrLaptop
                            ? closestLocations?.map((location, index) => (
                                  <li className='flex items-center mb-2  text-lg'>
                                      <button
                                          onClick={() =>
                                              handleSelectedLocation(location)
                                          }
                                      >
                                          <span className='w-3 h-3 rounded-full mr-2 '></span>

                                          {location.name}
                                      </button>
                                  </li>
                              ))
                            : locations?.splice(0, 2).map((location, index) => (
                                  <li className='flex items-center mb-2  text-lg'>
                                      <span className='w-3 h-3 rounded-full mr-2 '></span>

                                      {location}
                                  </li>
                              ))}
                    </ul>
                </div>
            ) : (
                <button
                    onClick={() => handleFetchNearestLocation()}
                    className='legend-box bg-white p-4 rounded-lg text-3xl shadow-md flex items-center gap-2'
                >
                    <FaMapLocationDot />
                    <MapPinned />
                    <p className='text-xl font-bold '>
                        Get Registration Centers to You
                    </p>
                </button>
            )}
        </>
    );
};
const LegendBoxMarker = () => {
    return (
        <div className='legend-box bg-white p-2 rounded-lg shadow-md'>
            <h3 className='text-xl   mb-2 flex items-center'>
                <img
                    src={location_green}
                    alt='Active Location Indicator'
                    className='w-10 h-10 mr-2'
                />
                Active Registration Center
            </h3>
            <h3 className='text-xl  mb-2 flex items-center'>
                <img
                    src={location_red}
                    alt='Inactive Location Indicator'
                    className='w-10 h-10 mr-2'
                />
                Coming Soon Registration Center
            </h3>
        </div>
    );
};
const LegendControl = (props) => {
    const {
        position,
        locations,
        handleFetchNearestLocation,
        closestLocations,
        handleSelectedLocation,
    } = props;

    return (
        <div className='leaflet-top leaflet-right'>
            <div className='leaflet-control legend-control'>
                <LegendBox
                    locations={locations}
                    handleFetchNearestLocation={handleFetchNearestLocation}
                    closestLocations={closestLocations}
                    handleSelectedLocation={handleSelectedLocation}
                />
            </div>
        </div>
    );
};
// const LegendControl2 = (props) => {
//     const { position, locations } = props;

//     return (
//         <div className='leaflet-bottom leaflet-right'>
//             <div className='leaflet-control legend-control'>
//                 <LegendBoxMarker />
//             </div>
//         </div>
//     );
// };
