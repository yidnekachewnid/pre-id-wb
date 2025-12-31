import axios from "axios";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
// import { CirclePlay } from "lucide-react";
import { FaCirclePlay } from "react-icons/fa6";
import ReactPlayer from "react-player";

const Body = () => {
    const [filter, setFilter] = useState("");
    const [videoToPlay, setVideoToPlay] = useState("all");
    const [videoModalOpen, setVideoModalOpen] = useState(false);
    const [sortBy, setSortBy] = useState("all");
    const [data, setData] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const { t, i18n } = useTranslation();
    const handleFetchThumbnail = (videoUrl) => {
        const getYouTubeId = (url) => {
            const regExp =
                /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
            const match = url.match(regExp);
            return match && match[2].length === 11 ? match[2] : null;
        };
        const videoId = getYouTubeId(videoUrl);
        return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    };

    const toggleVidModal = () => setVideoModalOpen((prev) => !prev);

    const handlePlayVideo = (videoId) => {
        setVideoToPlay(videoId);
        setVideoModalOpen(true);
    };

    const sortOptions = ["all", "video", "doc"];

    const handleFetchTrainingData = async () => {
        const endpoint = `${process.env.REACT_APP_BASE_URL}/training/`;

        const headers = {
            Accept: "application/json",
            "Content-Type": "application/json",
            "X-Requested-With": "nid-website",
        };

        try {
            const response = await axios.get(endpoint, { headers });
            setData(response.data);
        } catch (err) {
            console.error("Failed to fetch training data:", err);
        }
    };

    useEffect(() => {
        handleFetchTrainingData();
    }, []);

    useEffect(() => {
        let result = [...data];

        if (filter.trim()) {
            result = result.filter((item) =>
                item?.title?.toLowerCase().includes(filter.toLowerCase())
            );
        }

        if (sortBy !== "all") {
            result = result.filter(
                (item) => item?.type?.toLowerCase() === sortBy.toLowerCase()
            );
        }

        setFiltered(result);
    }, [data, filter, sortBy]);
    return (
        <div>
            <div className='flex w-full md:justify-start text-xl items-center bg-[#7EB1C2]'>
                <div className='flex w-full justify-between py-3.5 text-white md:px-0 px-8 md:mx-32'>
                    <div className='flex w-fit gap-2 items-center justify-center mx-auto '>
                        <div>Search</div>
                        <input
                            type='text'
                            onChange={(e) => setFilter(e.target.value)}
                            className='text-black px-2 rounded-sm'
                        />
                    </div>
                </div>
            </div>
            <div className='flex flex-wrap items-center gap-5 mx-auto pt-10 w-fit'>
                {sortOptions?.map((sortItem) => (
                    <button
                        key={sortItem}
                        onClick={() => setSortBy(sortItem)}
                        className={`${
                            sortBy?.toLowerCase() ===
                            sortItem?.type?.toLowerCase()
                                ? " border-b-2 border-b-green scale-[101%]"
                                : ""
                        } capitalize px-5 border border-b-MetallicBlue bg-MetallicBlue !rounded-md py-0.5 text-white`}
                    >
                        {sortItem}
                    </button>
                ))}
            </div>
            <div className='py-16 md:py-16 max-w-screen px-5'>
                {videoModalOpen && (
                    <div
                        className='fixed top-0 left-0 w-full h-full py-20 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-all duration-500'
                        onClick={toggleVidModal}
                    >
                        <div className='relative w-full h-full px-2 flex hover:cursor-pointer hover:scale-105 transition-all duration-500 items-center justify-center'>
                            {/* <Iframe
                                        url={vidModal}
                                        id=''
                                        className='flex w-[80%] h-full'
                                        display='block'
                                        position='relative'
                                        frameborder='0'
                                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                                        allowfullscreen
                                    /> */}

                            <ReactPlayer
                                url={videoToPlay}
                                width='80%'
                                height='100%'
                                style={{
                                    backgroundColor: "black",
                                }}
                            />
                        </div>
                    </div>
                )}
                <div className='grid md:grid-cols-3 gap-8 md:gap-10 text-center max-w-[1400px] mx-auto'>
                    {filtered?.map((item) =>
                        item.type.toLowerCase() === "doc" ? (
                            <div className='h-full shadow-md rounded-md overflow-clip max-w-[350px] md:max-w-max'>
                                <div
                                    onClick={(e) => {
                                        if (item.url) {
                                            if (
                                                item.url
                                                    .toLowerCase()
                                                    .startsWith("https")
                                            ) {
                                                window.open(item.url, "_blank");
                                            } else {
                                                window.open(
                                                    process.env
                                                        .REACT_APP_BASE_URL +
                                                        item.url,
                                                    "_blank"
                                                );
                                            }
                                        }
                                    }}
                                    className='w-full'
                                >
                                    <div className='transition-all duration-200  hover:scale-105 h-[300px] flex flex-col'>
                                        <div
                                            className={`${"items-center justify-center flex object-cover bg-white h-[300px] overflow-clip "}`}
                                        >
                                            <iframe
                                                title={item.title}
                                                src={item.url}
                                                width='100%'
                                                height='100%'
                                                frameBorder='0'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full gap-0 overflow-hidden rounded-b-lg shadow-lg bg-grey '>
                                            <div className='flex justify-between items-center px-3 pt-3 h-[40px]'>
                                                <h1
                                                    className='text-base font-semibold'
                                                    dangerouslySetInnerHTML={{
                                                        __html:
                                                            i18n.language ===
                                                            "amh"
                                                                ? item.title
                                                                : item.title_amh,
                                                    }}
                                                />

                                                {item.category !== "MoU" && (
                                                    <button
                                                        className='min-w-fit px-5 py-0.5 text-md text-white bg-green rounded-md hover:bg-[#083247]'
                                                        onClick={(e) => {
                                                            if (item.url) {
                                                                if (
                                                                    item.url
                                                                        .toLowerCase()
                                                                        .startsWith(
                                                                            "https"
                                                                        )
                                                                ) {
                                                                    window.open(
                                                                        item.url,
                                                                        "_blank"
                                                                    );
                                                                } else {
                                                                    window.open(
                                                                        process
                                                                            .env
                                                                            .REACT_APP_BASE_URL +
                                                                            item.url,
                                                                        "_blank"
                                                                    );
                                                                }
                                                            }
                                                        }}
                                                    >
                                                        {t("read-more")}
                                                    </button>
                                                )}
                                            </div>
                                            <div className='flex h-[30px] py-1 rounded-b-lg overflow-clip justify-center bg-'>
                                                <p className={`px-3`}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: item.url,
                                                        }}
                                                    />
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => handlePlayVideo(item.url)}
                                className='h-full'
                            >
                                <div className='flex flex-col shadow-md rounded-md overflow-clip min-h-[200px] h-full'>
                                    <div className='flex-1 w-full flex relative max-h-[230px]'>
                                        <img
                                            src={handleFetchThumbnail(item.url)}
                                            alt={item.title}
                                            className='w-full object-cover z-20'
                                        />
                                        <div className='absolute top-0 bottom-0 w-full flex items-center justify-center text-3xl z-30 bg-black/10 hover:bg-black/20'>
                                            <FaCirclePlay />
                                        </div>
                                    </div>
                                    <div className='flex-1 h-full px-10 space-y-3 py-5'>
                                        <p className='font-semibold text-lg'>
                                            {i18n.language === "amh"
                                                ? item["title_amh"]
                                                : i18n.language === "sid"
                                                ? item["title_sid"]
                                                : i18n.language === "or"
                                                ? item["title_om"]
                                                : i18n.language === "afar"
                                                ? item["title_aa"]
                                                : i18n.language === "tgr"
                                                ? item["title_tgr"]
                                                : item["title"]}
                                        </p>
                                        {/* <p>
                                        {i18n.language === "amh"
                                            ? item["description_amh"]
                                            : i18n.language === "sid"
                                            ? item["description_sid"]
                                            : i18n.language === "or"
                                            ? item["description_om"]
                                            : i18n.language === "afar"
                                            ? item["description_aa"]
                                            : i18n.language === "tgr"
                                            ? item["description_tgr"]
                                            : item["description"]}
                                    </p> */}
                                    </div>
                                </div>
                            </button>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default Body;
