import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const NewsSectionBar = () => {
    const [page, setPage] = useState("");
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handlePageChange = (page) => {
        setPage(page);
        if (page !== "") {
            navigate(`/${page.toLowerCase()}`, { state: { page: page } });
        }

        if (page === "") {
            navigate({ state: { page: page } });
        }
    };

    return (
        <div className='w-full'>
            <div className='flex px-4  bg-grey pt-5 justify-center items-end lg:hidden'>
                <ul className=' flex items-end  justify-center w-full h-full gap-2 text-[120%] place-items-end  '>
                    <div className=''>
                        <button
                            className={`${
                                page === "" ? " bg-white  px-4 " : ""
                            }content-center hover:cursor-pointer px-4  rounded-t-sm`}
                            onClick={() => handlePageChange("")}
                        >
                            {t("media-all")}
                        </button>
                    </div>

                    <div className=''>
                        <button
                            className={` ${
                                page === "news" ? " bg-white " : ""
                            }content-center px-2 hover:cursor-pointer rounded-t-sm `}
                            onClick={() => handlePageChange("news")}
                        >
                            {t("media-news")}
                        </button>
                    </div>

                    <div className=''>
                        <button
                            className={` ${
                                page === "press" ? " bg-white " : ""
                            }content-center px-2 hover:cursor-pointer  rounded-t-sm`}
                            onClick={() => handlePageChange("press")}
                        >
                            {t("media-press")}
                        </button>
                    </div>

                    <div className=''>
                        <button
                            className={`${
                                page === "tender" ? " bg-white " : ""
                            } content-center px-3  rounded-t-sm`}
                            onClick={() => handlePageChange("tender")}
                        >
                            {t("media-tender")}
                        </button>
                    </div>

                    <div className=''>
                        <button
                            className={`${
                                page === "webinar" ? " bg-white " : ""
                            } content-center px-3 hover:cursor-pointer  rounded-t-sm`}
                            onClick={() => handlePageChange("webinar")}
                        >
                            {t("media-webinar")}
                        </button>
                    </div>
                </ul>
            </div>
            <div id='updates' className='hidden lg:flex'>
                <div className='flex'>
                    <h1 className='px-16 text-2xl text-center text-white whitespace-nowrap bg-MetallicBlue rounded-t-md min-w-fit hidden md:block'>
                        <span className='items-center justify-center h-full rounded-sm hidden lg:flex '>
                            {t("media-trending")}
                        </span>
                    </h1>
                    <ul className='flex items-center justify-center w-full overflow-auto xl:overflow-auto gap-10 text-2xl '>
                        <div className=''>
                            <button
                                className={`${
                                    page === ""
                                        ? "underline decoration-[#00f7c7] decoration-4 decoration-offset-10"
                                        : ""
                                }content-center px-6 hover:cursor-pointer hover:underline  `}
                                onClick={() => handlePageChange("")}
                            >
                                {t("media-all")}
                            </button>
                        </div>

                        <div className=''>
                            <button
                                className={` ${
                                    page === "news"
                                        ? "underline decoration-[#00f7c7] decoration-4 decoration-offset-10"
                                        : ""
                                }content-center px-6 hover:cursor-pointer hover:underline  `}
                                onClick={() => handlePageChange("news")}
                            >
                                {t("media-news")}
                            </button>
                        </div>

                        <div className=''>
                            <button
                                className={` ${
                                    page === "press"
                                        ? "underline decoration-[#00f7c7] decoration-4 decoration-offset-10"
                                        : ""
                                }content-center px-6 hover:cursor-pointer hover:underline `}
                                onClick={() => handlePageChange("press")}
                            >
                                {t("media-press")}
                            </button>
                        </div>

                        <div className=''>
                            <button
                                className={`${
                                    page === "tender"
                                        ? "underline decoration-[#00f7c7] decoration-4 decoration-offset-10"
                                        : ""
                                } content-center px-6 hover:cursor-pointer hover:underline `}
                                onClick={() => handlePageChange("tender")}
                            >
                                {t("media-tender")}
                            </button>
                        </div>
                        <div className=''>
                            <button
                                className={`${
                                    page === "webinar"
                                        ? "underline decoration-[#00f7c7] decoration-4 decoration-offset-10"
                                        : ""
                                } content-center px-6 hover:cursor-pointer hover:underline `}
                                onClick={() => handlePageChange("webinar")}
                            >
                                {t("media-webinar")}
                            </button>
                        </div>
                    </ul>
                </div>

                <div>
                    <hr className='w-[100%] border-b-1 border-MetallicBlue font-light' />
                </div>
            </div>
        </div>
    );
};

export default NewsSectionBar;
