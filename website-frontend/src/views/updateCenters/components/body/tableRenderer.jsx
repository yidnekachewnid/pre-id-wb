import { useState } from "react";
import { useTranslation } from "react-i18next";

const TableRenderer = ({ data, title, type, tableCellTitle = "City" }) => {
    const [selectedLocation, setSelectedLocation] = useState("");
    const [showAllLocations, setShowAllLocations] = useState(false);
    const { t } = useTranslation();
    const handleLocationChange = (location) => {
        setSelectedLocation(location);
        setShowAllLocations(false);
    };

    const getFilteredEntries = () => {
        if (selectedLocation) {
            return data[selectedLocation];
        }
        return Object.values(data).flat();
    };

    const splitArrayInHalf = (array) => {
        const half = Math.ceil(array.length / 2);
        return [array.slice(0, half), array.slice(half)];
    };

    const handleShowAllLocations = () => {
        setShowAllLocations(true);
        setSelectedLocation("");
    };

    const isRegionalLocationApplicable = () => {
        return selectedLocation === "" || showAllLocations;
    };

    const excludedHeaders = [
        "Coop",
        "Dashen",
        "Oromia Bank",
        "Hibret",
        "BOA",
        "NIB",
        "Enat Bank",
        "Post Office",
        "CBE",
        "Ethio tele com",
        "Abyssinia",
    ];
    return (
        <div className='p-4' id='section1'>
            <h2 className='text-xl font-semibold text-center'>{title}</h2>

            {/* Link to show all locations */}
            <div className='flex justify-center mt-2 mb-4'>
                <span
                    onClick={handleShowAllLocations}
                    className='m-2 cursor-pointer text-blue-300'
                    style={{
                        textDecoration: "underline",
                        color: "rgb(35, 93, 113)",
                    }}
                >
                    Show All Locations
                </span>
            </div>

            {/* Display locations to select from */}
            <div className='flex justify-center flex-wrap mt-2 font-semibold'>
                {Object.keys(data).map((location) => (
                    <span
                        key={location}
                        onClick={() => handleLocationChange(location)}
                        className={`m-2 cursor-pointer ${
                            selectedLocation === location ? "underline" : ""
                        }`}
                        style={{ color: "rgb(35, 93, 113)" }} // Set color for location text
                    >
                        {location}
                    </span>
                ))}
            </div>
            <div className='flex justify-center mt-2'>
                {splitArrayInHalf(getFilteredEntries()).map((half, index) => {
                    let currentHeader = "";
                    return (
                        <table
                            key={index}
                            className='w-full sm:w-1/2 md:w-1/3 border-collapse border border-[#808080] mx-2'
                        >
                            <thead>
                                <tr>
                                    <th className='border border-[#808080] p-1'>
                                        {tableCellTitle}
                                    </th>
                                    <th className='border border-[#808080] p-1'>
                                        {type}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {half.map((item, idx) => {
                                    const group =
                                        item.city === "Addis Ababa"
                                            ? "Addis Ababa"
                                            : Object.entries(data).find(
                                                  ([region, locations]) =>
                                                      locations?.some(
                                                          (loc) =>
                                                              loc.city ===
                                                                  item.city &&
                                                              loc.SC === item.SC
                                                      )
                                              )?.[0] || "";

                                    const shouldInsertHeader =
                                        group &&
                                        group !== currentHeader &&
                                        !excludedHeaders.includes(group);

                                    const rows = [];

                                    if (shouldInsertHeader) {
                                        currentHeader = group;
                                        rows.push(
                                            <tr key={`header-${group}-${idx}`}>
                                                <td
                                                    colSpan={2}
                                                    className='border border-[#808080] p-1 text-center'
                                                    style={{
                                                        backgroundColor:
                                                            "rgb(35, 93, 113)",
                                                        color: "white",
                                                    }}
                                                >
                                                    {group}
                                                </td>
                                            </tr>
                                        );
                                    }

                                    rows.push(
                                        <tr key={idx}>
                                            <td className='border border-[#808080] p-1 text-center'>
                                                {t(item.city) || t(item.SC)}
                                            </td>
                                            <td className='border border-[#808080] p-1 text-center'>
                                                {t(item.SC)}
                                            </td>
                                        </tr>
                                    );

                                    return rows;
                                })}
                            </tbody>
                        </table>
                    );
                })}
            </div>
        </div>
    );
};

export default TableRenderer;
