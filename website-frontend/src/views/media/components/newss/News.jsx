import { useEffect, useMemo, useState } from "react";

import webinar from "../../../../assets/webinar.jpg";
import tender from "../../../../assets/tender.jpg";
import press from "../../../../assets/press.jpg";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import loadingGif from "../../../../assets/fingerprint.gif";
import { languageConstants } from "../../../../constants/languageEnums";
import axios from "axios";
const News = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(false);
    const handleFetchNews = async (page, amount, filter) => {
        setLoading(true);
        const NewsSectionByPagination = (page = 1, pageSize = 10) => {
            return `/News/NewsSection?page=${page}&page_size=${pageSize}`;
        };

        try {
            const headers = {
                Accept: "application/json",
                "Content-Type": "application/json",
                "X-Requested-With": "nid-website",
            };

            const response = await axios.get(
                process.env.REACT_APP_BASE_URL +
                    NewsSectionByPagination(page, amount, filter),
                {
                    headers: headers,
                }
            );
            if (response && response.data) {
                setNews(response.data);
            }
            setLoading(false);
        } catch (err) {
            console.log("failed to fetch");
        }
    };
    useEffect(() => {
        handleFetchNews(1, 5, "");
    }, []);

    const navigate = useNavigate();
    const { i18n } = useTranslation();

    const list = useMemo(() => {
        if (news?.results === null || news.results === undefined) return [];
        return news?.results?.sort(
            (a, b) => new Date(b.date) - new Date(a.date)
        );
    }, [news]);
    const languageSuffixMap = {
        en: "",
        amh: "_amh",
        or: "_om",
    };

    function getSingleLanguageContent(data) {
        const lang = i18n.language;
        const suffix = languageSuffixMap[lang] ?? "";
        const baseKeys = ["title", "sub_title", "description", "image", "date"];

        if (!data) {
            return Object.fromEntries(baseKeys.map((key) => [key, ""]));
        }

        const result = {
            status: data.status,
            type: data.type,
            linkTitle: data.title,
        };

        for (const key of baseKeys) {
            result[key] = data[`${key}${suffix}`] ?? data[key] ?? "";
        }

        return result;
    }

    return (
        <>
            {list?.length > 0 ? (
                <div className='w-full h-[20%] pt-16 mb-20 px-28'>
                    <div className='flex gap-3 w-full'>
                        <div
                            onClick={() =>
                                navigate(
                                    `/updates/${
                                        getSingleLanguageContent(list[0]).type
                                    }/${getSingleLanguageContent(
                                        list[0]
                                    ).linkTitle.replace(/ /g, "-")}`,
                                    {
                                        state: {
                                            news: getSingleLanguageContent(
                                                list[0]
                                            ),
                                        },
                                    }
                                )
                            }
                            className='h-[600px] cursor-pointer relative flex items-center justify-center basis-[50%]  transition-all duration-700 ease-in-out transform scale-100 hover:scale-95 rounded-md  '
                        >
                            <img
                                className='absolute object-cover object-left w-full h-full transition-all duration-500 ease-in-out transform scale-100 rounded-md hover:scale-100 hover:cursor-pointer'
                                src={
                                    process.env.REACT_APP_BASE_URL +
                                        getSingleLanguageContent(list[0])
                                            .image !==
                                    ""
                                        ? process.env.REACT_APP_BASE_URL +
                                          getSingleLanguageContent(list[0])
                                              .image
                                        : list[0]?.type === "Webinar"
                                        ? webinar
                                        : list[0]?.type === "Press"
                                        ? press
                                        : list[0]?.type === "Tender"
                                        ? tender
                                        : process.env.REACT_APP_BASE_URL +
                                          list[0]?.image
                                }
                                alt={
                                    getSingleLanguageContent(list[0])?.linkTitle
                                }
                            />

                            <div className='absolute bottom-0 left-0 right-0 h-full px-10 text-base'></div>
                            <div className='absolute bottom-0 left-0 right-0 px-10 py-10 text-base bg-news-gradient '>
                                <h1 className='pl-4 text-lg text-white whitespace-nowrap'>
                                    <span className='px-5 py-1 border-t-2 border-b-2 border-l-2 border-r-2 border-white rounded-sm'>
                                        Trending
                                    </span>
                                </h1>
                                <div className='flex p-4'>
                                    <div className='h-8 bg-[#21cfac] w-1 mr-2 my-3'></div>
                                    <p className='mt-2 text-lg xl:text-2xl text-white font-medium  line-clamp-1'>
                                        {
                                            getSingleLanguageContent(list[0])
                                                ?.title
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className='flex flex-col gap-2 basis-[50%]  h-[600px]'>
                            {/* one slightly bigger news */}
                            <div
                                onClick={() =>
                                    navigate(
                                        `/updates/${
                                            getSingleLanguageContent(list[1])
                                                ?.type
                                        }/${getSingleLanguageContent(
                                            list[1]
                                        )?.linkTitle.replace(/ /g, "-")}`,
                                        {
                                            state: {
                                                news: getSingleLanguageContent(
                                                    list[1]
                                                ),
                                            },
                                        }
                                    )
                                }
                                className='h-[380px] relative transition-all duration-700 ease-in-out transform scale-100 rounded-md cursor-pointer r hover:scale-95 '
                            >
                                <img
                                    className='object-cover w-full h-full rounded-md hover:cursor-pointer'
                                    src={
                                        process.env.REACT_APP_BASE_URL +
                                            getSingleLanguageContent(list[1])
                                                .image !==
                                        ""
                                            ? process.env.REACT_APP_BASE_URL +
                                              getSingleLanguageContent(list[1])
                                                  ?.image
                                            : list[1]?.type === "Webinar"
                                            ? webinar
                                            : list[1]?.type === "Press"
                                            ? press
                                            : list[1]?.type === "Tender"
                                            ? tender
                                            : process.env.REACT_APP_BASE_URL +
                                              getSingleLanguageContent(list[1])
                                                  ?.image
                                    }
                                    alt={
                                        getSingleLanguageContent(list[1])
                                            ?.linkTitle
                                    }
                                />
                                <div className='absolute bottom-0 left-0 right-0 px-10 h-[90%] text-base '></div>
                                <div className='absolute bottom-0 left-0 right-0 px-4 py-2 bg-news-gradient'>
                                    <div className='flex p-4'>
                                        <div className='h-8  bg-[#21cfac] w-1 mr-2 mt-3'></div>
                                        <p className='mt-2 text-base xl:text-lg text-white  line-clamp-1'>
                                            {
                                                getSingleLanguageContent(
                                                    list[1]
                                                )?.title
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Two small news */}
                            <div className='flex gap-2 h-[212px]'>
                                <div
                                    onClick={() =>
                                        navigate(
                                            `/updates/${
                                                getSingleLanguageContent(
                                                    list[2]
                                                )?.type
                                            }/${getSingleLanguageContent(
                                                list[2]
                                            )?.linkTitle.replace(/ /g, "-")}`,
                                            {
                                                state: {
                                                    news: getSingleLanguageContent(
                                                        list[2]
                                                    ),
                                                },
                                            }
                                        )
                                    }
                                    className=' cursor-pointer r relative basis-[50%] transition-all duration-700 ease-in-out transform scale-100 hover:scale-95'
                                >
                                    <img
                                        className='object-cover w-full h-full rounded-md hover:cursor-pointer'
                                        src={
                                            process.env.REACT_APP_BASE_URL +
                                                getSingleLanguageContent(
                                                    list[2]
                                                )?.image !==
                                            ""
                                                ? process.env
                                                      .REACT_APP_BASE_URL +
                                                  getSingleLanguageContent(
                                                      list[2]
                                                  )?.image
                                                : list[2]?.type === "Webinar"
                                                ? webinar
                                                : list[2]?.type === "Press"
                                                ? press
                                                : list[2]?.type === "Tender"
                                                ? tender
                                                : process.env
                                                      .REACT_APP_BASE_URL +
                                                  getSingleLanguageContent(
                                                      list[2]
                                                  )?.image
                                        }
                                        alt={
                                            getSingleLanguageContent(list[2])
                                                .linkTitle
                                        }
                                    />
                                    <div className='absolute bottom-0 left-0 right-0 px-10 h-[90%] text-base'></div>
                                    <div className='absolute bottom-0 left-0 right-0 px-4 py-2 bg-news-gradient'>
                                        <div className='flex p-4'>
                                            <div className='h-8  bg-[#21cfac] w-1 mr-2 mt-3'></div>

                                            <p className='mt-2 text-base xl:text-lg 2xl:text-xl text-white  line-clamp-1'>
                                                {
                                                    getSingleLanguageContent(
                                                        list[2]
                                                    )?.title
                                                }{" "}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    onClick={() =>
                                        navigate(
                                            `/updates/${
                                                getSingleLanguageContent(
                                                    list[3]
                                                ).type
                                            }/${getSingleLanguageContent(
                                                list[3]
                                            ).linkTitle.replace(/ /g, "-")}`,
                                            {
                                                state: {
                                                    news: getSingleLanguageContent(
                                                        list[3]
                                                    ),
                                                },
                                            }
                                        )
                                    }
                                    className='cursor-pointer r relative basis-[50%] transition-all duration-700 ease-in-out transform scale-100 hover:scale-95'
                                >
                                    <img
                                        className='object-cover w-full h-full rounded-md hover:cursor-pointer'
                                        src={
                                            process.env.REACT_APP_BASE_URL +
                                                getSingleLanguageContent(
                                                    list[3]
                                                )?.image !==
                                            ""
                                                ? process.env
                                                      .REACT_APP_BASE_URL +
                                                  getSingleLanguageContent(
                                                      list[3]
                                                  )?.image
                                                : list[3]?.type === "Webinar"
                                                ? webinar
                                                : list[3]?.type === "Press"
                                                ? press
                                                : list[3]?.type === "Tender"
                                                ? tender
                                                : process.env
                                                      .REACT_APP_BASE_URL +
                                                  getSingleLanguageContent(
                                                      list[3]
                                                  )?.image
                                        }
                                        alt={
                                            getSingleLanguageContent(list[3])
                                                ?.image
                                        }
                                    />
                                    <div className='absolute bottom-0 left-0 right-0 px-10 h-[90%] text-base'></div>
                                    <div className='absolute bottom-0 left-0 right-0 px-4 py-2 bg-news-gradient'>
                                        <div className='flex p-4'>
                                            <div className='h-8  bg-[#21cfac] w-1 mr-2 mt-3'></div>

                                            <p className='mt-2 text-base xl:text-lg 2xl:text-xl text-white  line-clamp-1'>
                                                {
                                                    getSingleLanguageContent(
                                                        list[3]
                                                    )?.title
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='h-[90vh] items-center flex w-full justify-center bg-[#FCFCFF]'>
                    <img src={loadingGif} className='h-52 ' />
                </div>
            )}
        </>
    );
};
export default News;
