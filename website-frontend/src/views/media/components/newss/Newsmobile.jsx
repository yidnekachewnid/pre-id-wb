import { useEffect, useMemo, useState } from "react";
import TextTruncate from "react-text-truncate";
import i18next from "i18next";
import { useNavigate } from "react-router-dom";
import { Animate } from "../../../../hooks/animations";
import webinar from "../../../../assets/webinar.jpg";
import tender from "../../../../assets/tender.jpg";
import press from "../../../../assets/press.jpg";
import loadingGif from "../../../../assets/fingerprint.gif";
import axios from "axios";
import { useTranslation } from "react-i18next";

const NewsMobile = () => {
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
                <div className='flex bg-grey w-full'>
                    <div className='w-full flex flex-col justify-center mx-6 mb-7 mt-7 items-center '>
                        <div className='flex-col w-full items-center'>
                            {/******************************************  Big News ****************************************************/}
                            <Animate.FadeIn>
                                <div
                                    onClick={() =>
                                        navigate(
                                            `/updates/${
                                                getSingleLanguageContent(
                                                    list[0]
                                                ).type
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
                                    className='relative flex flex-col mt-5 text-left rounded-sm bg-darkorange'
                                >
                                    <img
                                        className='w-[100] object-cover h-full align-middle rounded-sm shadow-md max-h-[350px] xl:max-h-[400px]'
                                        src={
                                            process.env.REACT_APP_BASE_URL +
                                                getSingleLanguageContent(
                                                    list[0]
                                                ).image !==
                                            ""
                                                ? process.env
                                                      .REACT_APP_BASE_URL +
                                                  getSingleLanguageContent(
                                                      list[0]
                                                  ).image
                                                : list[0]?.type === "Webinar"
                                                ? webinar
                                                : list[0]?.type === "Press"
                                                ? press
                                                : list[0]?.type === "Tender"
                                                ? tender
                                                : process.env
                                                      .REACT_APP_BASE_URL +
                                                  list[0]?.image
                                        }
                                        alt={
                                            getSingleLanguageContent(list[0])
                                                ?.linkTitle
                                        }
                                    />

                                    <div className='absolute flex w-[100%] bottom-0 left-0 right-0 px-4 py-4 text-base bg-news-gradient'>
                                        {" "}
                                        <div class=' h-8  bg-[#21cfac] w-1 mr-2 my-1'></div>
                                        <h1 className='w-full leading-tight text-white '>
                                            {" "}
                                            <TextTruncate
                                                line={2}
                                                element='span'
                                                truncateText='…'
                                                text={
                                                    getSingleLanguageContent(
                                                        list[0]
                                                    )?.title
                                                }
                                            />
                                        </h1>
                                    </div>
                                </div>
                            </Animate.FadeIn>

                            {/****************************************** Small News wrapper ****************************************************/}
                            <div className='grid grid-cols-2 gap-5'>
                                {/****************************************** Left -Small News ****************************************************/}
                                <Animate.FadeIn>
                                    <div
                                        onClick={() =>
                                            navigate(
                                                `/updates/${
                                                    getSingleLanguageContent(
                                                        list[1]
                                                    )?.type
                                                }/${getSingleLanguageContent(
                                                    list[1]
                                                )?.linkTitle.replace(
                                                    / /g,
                                                    "-"
                                                )}`,
                                                {
                                                    state: {
                                                        news: getSingleLanguageContent(
                                                            list[1]
                                                        ),
                                                    },
                                                }
                                            )
                                        }
                                        className='relative flex flex-col mt-5 text-left '
                                    >
                                        <img
                                            className='object-cover w-[100%] sm:h-40 shadow-md rounded-sm justify-start flex'
                                            src={
                                                process.env.REACT_APP_BASE_URL +
                                                    getSingleLanguageContent(
                                                        list[1]
                                                    ).image !==
                                                ""
                                                    ? process.env
                                                          .REACT_APP_BASE_URL +
                                                      getSingleLanguageContent(
                                                          list[1]
                                                      )?.image
                                                    : list[1]?.type ===
                                                      "Webinar"
                                                    ? webinar
                                                    : list[1]?.type === "Press"
                                                    ? press
                                                    : list[1]?.type === "Tender"
                                                    ? tender
                                                    : process.env
                                                          .REACT_APP_BASE_URL +
                                                      getSingleLanguageContent(
                                                          list[1]
                                                      )?.image
                                            }
                                            alt={
                                                getSingleLanguageContent(
                                                    list[1]
                                                )?.linkTitle
                                            }
                                        />

                                        <div className='flex absolute w-[100%] bottom-0 left-0 right-0 px-2 py-2 text-base bg-news-gradient  '>
                                            {" "}
                                            <div class=' h-5  bg-[#21cfac] w-1 mr-2 my-1'></div>
                                            <h1 className='w-full text-xs leading-tight tracking-tighter text-white overflow-clip '>
                                                {" "}
                                                <TextTruncate
                                                    line={2}
                                                    element='span'
                                                    truncateText='…'
                                                    text={
                                                        getSingleLanguageContent(
                                                            list[1]
                                                        )?.title
                                                    }
                                                />
                                            </h1>
                                        </div>
                                    </div>
                                </Animate.FadeIn>

                                {/******************************************  Right - Small News ****************************************************/}
                                <Animate.FadeIn>
                                    <div
                                        onClick={() =>
                                            navigate(
                                                `/updates/${
                                                    getSingleLanguageContent(
                                                        list[2]
                                                    )?.type
                                                }/${getSingleLanguageContent(
                                                    list[2]
                                                )?.linkTitle.replace(
                                                    / /g,
                                                    "-"
                                                )}`,
                                                {
                                                    state: {
                                                        news: getSingleLanguageContent(
                                                            list[2]
                                                        ),
                                                    },
                                                }
                                            )
                                        }
                                        className='relative flex flex-col mt-5 text-left w-[100%] '
                                    >
                                        <img
                                            className='object-cover w-[100%]  sm:h-40 shadow-md rounded-sm justify-end flex'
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
                                                    : list[2]?.type ===
                                                      "Webinar"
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
                                                getSingleLanguageContent(
                                                    list[2]
                                                ).linkTitle
                                            }
                                        />

                                        <div className='flex absolute w-[100%] bottom-0 left-0 right-0 px-2 py-2 text-base bg-news-gradient  '>
                                            {" "}
                                            <div class=' h-5  bg-[#21cfac] w-1 mr-2 my-1'></div>
                                            <h1 className='w-full text-xs leading-tight tracking-tighter text-white '>
                                                {" "}
                                                <TextTruncate
                                                    line={2}
                                                    element='span'
                                                    truncateText='…'
                                                    text={
                                                        getSingleLanguageContent(
                                                            list[2]
                                                        )?.title
                                                    }
                                                />
                                            </h1>
                                        </div>
                                    </div>
                                </Animate.FadeIn>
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
export default NewsMobile;
