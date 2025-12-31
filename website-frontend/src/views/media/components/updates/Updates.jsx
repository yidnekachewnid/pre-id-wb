import { getNewsListPaginated } from "../../../../redux/actions";
import { getNewsPaginated } from "../../../../redux/selectors";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import ReactPaginate from "react-paginate";
import { useDispatch, useSelector } from "react-redux";
import NewsSectionBar from "./components/NewsSectionBar";
import { useLocation, useNavigate } from "react-router";
import webinar from "../../../../assets/webinar.jpg";
import tender from "../../../../assets/tender.jpg";
import press from "../../../../assets/press.jpg";
import removeMarkdown from "remove-markdown";
import { languageConstants } from "../../../../constants/languageEnums";
import loadingGif from "../../../../assets/fingerprint.gif";

const Updates = () => {
    const location = useLocation();
    const page = location.pathname.split("/")[1];
    const data = useSelector(getNewsPaginated);
    const { i18n } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [pageCount, setPageCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const handlePageClick = ({ selected }) => {
        setCurrentPage(selected);
    };

    useState(() => {
        setCurrentPage(0);
    }, [page, location.state]);

    useEffect(() => {
        setIsLoading(true);
        const filterChecker =
            location.state !== null && location.state !== undefined ? page : "";
        const query =
            "&fields=title_amh&fields=date&fields=image&fields=title&fields=type&fields=sub_title&fields=status&fields=date_amh&fields=sub_title_amh&fields=date_amh&fields=image_amh&fields=title_om&fields=date_om&fields=sub_title_om&fields=image_om&fields=title_ti&fields=title_aa&fields=date_aa&fields=title_sid&fields=sub_title_sid&fields=image_sid";
        dispatch(
            getNewsListPaginated(currentPage + 1, 6, filterChecker, query)
        );
        setIsLoading(false);
    }, [currentPage, page, location.state]);
    useEffect(() => {
        if (data.count || data.current_page) setPageCount(data?.count);
    }, [data]);

    useEffect(() => {
        if (
            window.location.pathname === "/press" ||
            window.location.pathname === "/news" ||
            window.location.pathname === "/tender"
        ) {
            setTimeout(() => {
                const pressElement = document.getElementById("updates");
                if (pressElement) {
                    pressElement.scrollIntoView({ behavior: "smooth" });
                }
            }, 100);
        }
    }, []);

    const turnicate = (changeString) => {
        const changedString =
            changeString.length > 300
                ? changeString.slice(0, 300) + "... Read more"
                : changeString;
        return changedString;
    };

    const imgCheck = (latestNewsItem) => {
        return process.env.REACT_APP_BASE_URL + latestNewsItem?.image !== ""
            ? process.env.REACT_APP_BASE_URL + latestNewsItem?.image
            : latestNewsItem.type === "webinar"
            ? webinar
            : latestNewsItem.type === "press"
            ? press
            : latestNewsItem.type === "tender"
            ? tender
            : process.env.REACT_APP_BASE_URL + latestNewsItem.image;
    };

    const languageSuffixMap = {
        en: "",
        amh: "_amh",
        or: "_om",
    };

    const newsList = useMemo(() => {
        const lang = i18n.language;
        const suffix = languageSuffixMap[lang] ?? "";
        const baseKeys = ["title", "sub_title", "image", "date"];

        if (!data?.results?.length) return [];

        return data.results.map((item) => {
            const result = {
                status: item.status,
                type: item.type,
                linkTitle: item.title,
            };

            for (const key of baseKeys) {
                result[key] = item[`${key}${suffix}`] ?? item[key] ?? "";
            }

            return result;
        });
    }, [i18n.language, data]);

    const latestNews = useMemo(
        () => newsList?.sort((a, b) => new Date(b.date) - new Date(a.date)),
        [newsList]
    );

    const handleSinglePageNewsNavigation = (latest) => {
        navigate(
            `/updates/${latest.type}/${latest.title.replace(/ /g, "-")} `,
            {
                state: {
                    news: latest,
                },
            }
        );
    };
    return (
        <>
            {!isLoading ? (
                <div className='px-5 md:px-8 lg:px-28 mt-12 mb-6 h-1/6 flex flex-col gap-10'>
                    <NewsSectionBar />

                    <div className='grid lg:grid-cols-9 gap-8 h-[500px] overflow-clip'>
                        <div className='hidden lg:block lg:col-span-4 h-[500px]'>
                            {latestNews[0] && (
                                <button
                                    onClick={() =>
                                        handleSinglePageNewsNavigation(
                                            latestNews[0]
                                        )
                                    }
                                    key={latestNews[0].id}
                                    className='flex lg:flex-col gap-2 cursor-pointer h-full'
                                >
                                    <div className='flex aspect-square md:aspect-[7/3] w-full max-w-[130px] md:max-w-[800px] rounded-md overflow-clip'>
                                        <img
                                            src={imgCheck(latestNews[0])}
                                            alt={latestNews[0].title}
                                            className='object-cover w-full'
                                        />
                                    </div>
                                    <div className='flex flex-col py-1 justify-between w-full text-justify'>
                                        <h1 className='w-full line-clamp-2 text-2xl font-semibold'>
                                            {latestNews[0].title}
                                        </h1>
                                    </div>
                                </button>
                            )}
                        </div>
                        <div className='flex flex-col lg:grid grid-cols-2 gap-5 lg:col-span-5 h-[500px] overflow-y-scroll'>
                            {latestNews?.map((latest) => (
                                <button
                                    onClick={() =>
                                        handleSinglePageNewsNavigation(latest)
                                    }
                                    key={latest.id}
                                    className='flex lg:flex-col gap-2 cursor-pointer h-full'
                                >
                                    <div className='flex aspect-square md:aspect-[7/3] md:max-h-[200px] w-full max-w-[130px] md:max-w-[800px] rounded-md overflow-clip'>
                                        <img
                                            src={imgCheck(latest)}
                                            alt={latest.title}
                                            className='object-cover w-full'
                                        />
                                    </div>
                                    <div className='flex flex-col py-1 justify-between w-full text-justify'>
                                        <h1 className='w-full line-clamp-2 text-2xl font-semibold'>
                                            {latest.title}
                                        </h1>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <ReactPaginate
                        previousLabel={"Previous"}
                        nextLabel={"Next"}
                        breakLabel={"..."}
                        pageCount={pageCount}
                        marginPagesDisplayed={1}
                        pageRangeDisplayed={1}
                        onPageChange={handlePageClick}
                        previousClassName='border border-opacity-20 rounded-sm hover:bg-green px-3 py-1'
                        nextClassName='border border-opacity-20 rounded-sm hover:bg-green px-3 py-1'
                        pageClassName='border border-opacity-20 rounded-sm hover:bg-green px-3 py-1'
                        containerClassName={
                            "pagination flex justify-center text-MetallicBlue  gap-3"
                        }
                        activeClassName={"active bg-green"}
                    />
                </div>
            ) : (
                <div className='h-[90vh] items-center flex w-full justify-center bg-[#FCFCFF]'>
                    <img src={loadingGif} className='h-52 ' />
                </div>
            )}
        </>
    );
};
export default Updates;
