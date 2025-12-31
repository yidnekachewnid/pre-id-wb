import { useCallback, useEffect, useState } from "react";
import list_of_ids from "./list_of_ids.json";
import populationData from "./populationData.json";
import useMapHook from "./useMapHook.jsx";
import zoneCapitals from "./zoneCapitals.json";
import { Sparkle } from "lucide-react";
import bg from "./background-map.jpg";
import registrationData from "./RegionRegistrationData.json";

const EthiopiaMap = () => {
    const [openLegend, setOpenLegend] = useState(false);
    const [currentPath, setCurrentPath] = useState(null);
    const [tooltip, setTooltip] = useState({
        visible: false,
        x: 0,
        y: 0,
        text: "",
        id: "",
        capital: "",
    });

    console.log("tooltip id", tooltip.id);
    const colors = {
        "tigray.": "#fafafa",
        tigray: "#ffd5d5",
        afar: "#ffe9d5",
        amhara: "#fffdd5",
        "benishangul-gumuz": "#d8ffc3",
        somali: "#d5ffe4",
        oromia: "#c3feff",
        gambela: "#c3e1ff",
        harari: "#ffc3d5",
        "south west ethiopia peoples": "#d8d5ff",
        "south ethiopia regional state": "#e8c3ff",
        "chartered cities": "#fafafa",
        sidama: "#FBAD06",
        "central ethiopia regional state": "#ffd5f3",
    };

    const pathFill = (id) => {
        for (const region in list_of_ids) {
            if (list_of_ids[region].includes(id)) {
                return { fill: colors[region] };
            }
        }
        return { fill: "#FFFFFF" };
    };
    const getRegionByZoneId = (zoneId) => {
        for (const [region, zones] of Object.entries(list_of_ids)) {
            if (zones.includes(zoneId)) {
                if (region === "chartered cities") {
                    return zoneId.toLowerCase();
                }
                return region;
            }
        }
        return null;
    };

    const applyColors = () => {
        const svg = document.querySelector("svg");

        document.querySelectorAll("path").forEach((path) => {
            const regionId = path.getAttribute("id");

            if (!regionId) return;

            const fillData = pathFill(regionId);

            if (fillData && fillData.fill) {
                path.style.fill = fillData.fill;
            }

            const bbox = path.getBBox();
            const centerX = bbox.x + bbox.width / 2;
            const centerY = bbox.y + bbox.height / 2;

            const text = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "text"
            );
            text.setAttribute("x", centerX);
            text.setAttribute("y", centerY);
            text.setAttribute("text-anchor", "middle");
            text.setAttribute("dominant-baseline", "middle");
            text.setAttribute("fill", "#000");
            text.style.fontSize = "5px";

            text.textContent = capitalizeWords(regionId);
            text.style.pointerEvents = "none";

            svg.appendChild(text);
        });
    };

    const capitalizeWords = (str) => {
        return str
            .split(" ")
            .map(
                (word) =>
                    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            )
            .join(" ");
    };

    useEffect(() => {
        setTimeout(() => {
            applyColors();
        }, 100);
    }, []);

    const debounce = (fn, delay) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    };
    const handleRemovePreviousId = (path) => {
        console.log("path", path);
        if (path === null || path === undefined) return;
        path.style.transition = "transform 0.3s ease";
        path.removeAttribute("transform");
        path.style.filter = "";
        path.removeAttribute("filter");

        // Ensure visibility
        path.style.display = "inline";
        path.style.opacity = "1";

        const originalParentId = path.dataset.originalParent;
        if (originalParentId) {
            const originalParent = document.getElementById(originalParentId);
            if (originalParent && path.parentElement !== originalParent) {
                originalParent.appendChild(path);
            }
        }

        document.querySelectorAll("text").forEach((textElem) => {
            textElem.style.transition = "opacity 0.3s ease";
            textElem.style.opacity = "1";
        });

        setTooltip({
            visible: false,
            x: 0,
            y: 0,
            text: "",
            id: "",
            capital: "",
        });
    };
    const handleMouseEnter = useCallback(
        debounce((event) => {
            const path = event.target;
            if (!path || !path.id) return;
            handleRemovePreviousId(currentPath);

            const bbox = path.getBBox();
            const cx = bbox.x + bbox.width / 2;
            const cy = bbox.y + bbox.height / 2;

            path.dataset.originalParent = path.parentNode.id;

            const hoverLayer = document.getElementById("hover-layer");
            if (hoverLayer) {
                while (hoverLayer.firstChild) {
                    hoverLayer.removeChild(hoverLayer.firstChild);
                }
                hoverLayer.appendChild(path);
            }
            path.style.transition = "transform 0.3s ease, filter 0.3s ease";
            path.style.filter = "drop-shadow(4px 4px 6px rgba(0, 0, 0, 0.7))";
            path.setAttribute(
                "transform",
                `translate(${cx}, ${cy}) scale(1.2) translate(${-cx}, ${-cy})`
            );

            document.querySelectorAll("text").forEach((textElem) => {
                textElem.style.transition = "opacity 0.3s ease";
                textElem.style.opacity = "0";
            });

            document.querySelectorAll("text").forEach((textElem) => {
                const textX = textElem.getAttribute("x");
                const textY = textElem.getAttribute("y");
                if (textX === String(cx) && textY === String(cy)) {
                    textElem.style.opacity = "1";
                }
            });

            const rect = path.getBoundingClientRect();
            setTooltip({
                visible: true,
                x: rect.x + window.scrollX + rect.width / 2,
                y: rect.y + window.scrollY - 20,
                text: `${capitalizeWords(path.id.replace(/_/g, " "))} `,
                capital: ` ${
                    zoneCapitals[path.id.replace(/_/g, " ")] || "Unknown"
                }`,
                id: path.id,
            });

            setCurrentPath(path);
        }, 0),

        []
    );

    const handleMouseLeave = (event) => {
        const path = event.target;
        if (!path) return;

        path.style.transition = "transform 0.3s ease";
        path.removeAttribute("transform");
        path.style.filter = "";
        path.removeAttribute("filter");

        // Ensure visibility
        path.style.display = "inline";
        path.style.opacity = "1";

        const originalParentId = path.dataset.originalParent;
        if (originalParentId) {
            const originalParent = document.getElementById(originalParentId);
            if (originalParent && path.parentElement !== originalParent) {
                originalParent.appendChild(path);
            }
        }

        document.querySelectorAll("text").forEach((textElem) => {
            textElem.style.transition = "opacity 0.3s ease";
            textElem.style.opacity = "1";
        });

        setTooltip({
            visible: false,
            x: 0,
            y: 0,
            text: "",
            id: "",
            capital: "",
        });
    };

    const [overlayVisible, setOverlayVisible] = useState(false);
    const handleLegendMouseEnter = (region) => {
        const zoneIds = list_of_ids[region];
        setOverlayVisible(true);
        const hoverLayer = document.getElementById("hover-layer");

        // Shadow all other regions
        const allZoneIds = Object.values(list_of_ids).flat();
        allZoneIds.forEach((zoneId) => {
            const path = document.getElementById(zoneId);
            if (path && !zoneIds.includes(zoneId)) {
                path.style.filter = "brightness(0.5)"; // Apply shadow effect
            }
        });

        zoneIds.forEach((zoneId) => {
            const path = document.getElementById(zoneId);
            if (path) {
                path.dataset.originalParent = path.parentNode.id;
                if (hoverLayer) {
                    hoverLayer.appendChild(path);
                }

                // Get the bounding box of the path
                const bbox = path.getBBox();
                const cx = bbox.x + bbox.width / 2;
                const cy = bbox.y + bbox.height / 2;

                path.setAttribute(
                    "transform",
                    `translate(${cx}, ${cy} translate(${-cx}, ${-cy})`
                );

                path.style.transition = "transform 0.3s ease";
            }
        });
    };

    const handleLegendMouseLeave = (region) => {
        const zoneIds = list_of_ids[region];
        setOverlayVisible(false);

        // Remove shadow from all regions
        const allZoneIds = Object.values(list_of_ids).flat();
        allZoneIds.forEach((zoneId) => {
            const path = document.getElementById(zoneId);
            if (path) {
                path.style.filter = "";
            }
        });

        zoneIds.forEach((zoneId) => {
            const path = document.getElementById(zoneId);
            if (path) {
                const originalParentId = path.dataset.originalParent;
                if (originalParentId) {
                    const originalParent =
                        document.getElementById(originalParentId);
                    if (originalParent) {
                        originalParent.appendChild(path);
                    }
                }
                path.style.transition = "transform 0.3s ease";
                path.setAttribute("transform", "");
            }
        });
    };

    const mapSvg = useMapHook({ handleMouseEnter, handleMouseLeave, pathFill });
    return (
        <div
            className='min-h-screen flex flex-col justify-between md:justify-center items-center relative bg-[lightgray] py-10'
            style={{
                background: `url(${bg}) no-repeat center center`,
                backgroundSize: "cover",
            }}
        >
            <p className='text-3xl font-semibold mb-5'>Ethiopia Zone Map</p>
            {tooltip.visible && (
                <div
                    className='absolute text-black bg-white px-5 py-5 rounded-md shadow-md z-30'
                    style={{
                        top: tooltip.y,
                        left: tooltip.x,
                        transform: "translate(-50%, -100%)",
                    }}
                >
                    <p>Zone: {tooltip.text}</p>
                    <p className='flex items-center'>
                        <span className='w-fit'>Capital: </span>
                        <Sparkle
                            color='#ffd700'
                            className='fill-[#ffd700] text-[#ffd700] border-[#ffd700]'
                        />
                        {tooltip.capital}
                    </p>
                    <p>Population Size: {populationData[tooltip.id]}</p>
                    {(() => {
                        const region = getRegionByZoneId(tooltip.id);
                        return (
                            <>
                                <p>
                                    Fayda issued in {region}:{" "}
                                    {region && registrationData[region]
                                        ? registrationData[region]
                                        : "Unknown"}
                                </p>
                            </>
                        );
                    })()}
                </div>
            )}
            {mapSvg}
            <div></div>
            <div className='max-h-[200px] overflow-y-scroll md:hidden absolute top-10 right-10 bg-white p-4 rounded shadow-lg z-30 scrollbar-hide space-y-3'>
                {!openLegend ? (
                    <button
                        onClick={() => {
                            setOpenLegend(!openLegend);
                        }}
                        className='w-full border rounded-md shadow-sm px-3 py-0.5'
                    >
                        Show map legends
                    </button>
                ) : (
                    <div className='flex flex-wrap justify-between'>
                        <h3 className='font-bold'>Map Legends</h3>
                        <button
                            onClick={() => {
                                setOpenLegend(!openLegend);
                            }}
                            className='border px-3 py-0.5 rounded-md shadow-sm'
                        >
                            Hide
                        </button>
                    </div>
                )}
                {openLegend ? (
                    <ul>
                        {Object.entries(colors).map(([region, color]) => {
                            if (region === "tigray.") return null;
                            return (
                                <li
                                    key={region}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        cursor: "pointer",
                                    }}
                                    onMouseEnter={() =>
                                        handleLegendMouseEnter(region)
                                    }
                                    onMouseLeave={() =>
                                        handleLegendMouseLeave(region)
                                    }
                                >
                                    <span
                                        style={{
                                            backgroundColor: color,
                                            width: 20,
                                            height: 20,
                                            marginRight: 10,
                                        }}
                                    ></span>
                                    <span>{capitalizeWords(region)}</span>
                                </li>
                            );
                        })}
                    </ul>
                ) : null}
            </div>
            {/* Legend Section */}
            <div className='hidden md:block sm:absolute top-10 right-10 bg-white p-4 rounded shadow-lg z-20'>
                <h3 className='font-bold'>Map Legend</h3>
                <ul>
                    {Object.entries(colors).map(([region, color]) => {
                        if (region === "tigray.") return null;

                        return (
                            <li
                                key={region}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    cursor: "pointer",
                                }}
                                onMouseEnter={() =>
                                    handleLegendMouseEnter(region)
                                }
                                onMouseLeave={() =>
                                    handleLegendMouseLeave(region)
                                }
                            >
                                <span
                                    style={{
                                        backgroundColor: color,
                                        width: 20,
                                        height: 20,
                                        marginRight: 10,
                                    }}
                                ></span>
                                <span>{capitalizeWords(region)}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default EthiopiaMap;
