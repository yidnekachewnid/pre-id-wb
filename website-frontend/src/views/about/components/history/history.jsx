import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Pilot from "./pilot";
import { useMediaQuery } from "react-responsive";
import i18next from "i18next";

const History = ({ list }) => {
  useEffect(()=>
  {
    console.log(list)
  },[])
  const { t } = useTranslation();

  const one = useMediaQuery({
    query: "(max-height: 300px)",
  });

  const TwoFiveZeroPercent = useMediaQuery({
    query: "(max-height: 400px)",
  });

  const TwoZeroZeroPercent = useMediaQuery({
    query: "(max-height: 500px)",
  });

  const OneSevenFivePercent = useMediaQuery({
    query: "(max-height: 600px)",
  });

  const OneFivePercent = useMediaQuery({
    query: "(max-height: 700px)",
  });

  const OneTwoFivePercent = useMediaQuery({
    query: "(max-height: 800px)",
  });

  const OneOneTenPercent = useMediaQuery({
    query: "(max-height: 900px)",
  });
  const isDesktopOrLaptop = useMediaQuery({
    query: "(min-width: 1224px)",
  });

  return (
    <>
      {list ? (
        <>
          {isDesktopOrLaptop ? (
            <div className="flex flex-col gap-16 mt-8 bg-darkorang ">
              <div class="overflow-hidden px-20 flex flex-col items-center justify-center ">
                <div className="flex flex-col items-center justify-center w-full py-2 mt-10 text-center  bg-darkblus">
                  {/* <Animate.FadeUp> */}
                  <div className="flex text-6xl">
                    <h1 className="pr-2 font-bold  text-MetallicBlue ">
                      {t("nid")}
                    </h1>
                    <h1 className="font-semibold   text-green">
                      {t("about-history")}
                    </h1>
                  </div>
                  {/* </Animate.FadeUp> */}
                </div>

                <div className="text-xl mx-28 ">
                  <p className="mb-10 text-center text-MetallicBlue ">
                    {/* {t("about-history-text")} */}
                  </p>
                </div>

                <div class="  bg-lightblu flex justify-center items-center">
                  <div class=" flex justify-center items-center">
                    <div class="grid grid-cols-4 gap-2    ">
                      {list.map((listItem, index) => (
                        <div class={" flex flex-col   "}>
                          {/* <a href="" class={`${index % 2 ? "bg-green" : " bg-darkgreen"} block shadow-md hover:shadow-xl w-full overflow-hidden`}> */}

                          <div
                            className={`${
                              one
                                ? "   overflow-hidden bg-violt flex flex-col  h-[20%] md:text-[1rem] md:leading-[1.7rem]  text-xl pl-[11%]"
                                : TwoFiveZeroPercent
                                ? "   overflow-hidden bg-violt flex flex-col  h-[20%]  md:text-[1rem] md:leading-[1.7rem]  text-xl pl-[11%]"
                                : TwoZeroZeroPercent
                                ? "   overflow-hidden bg-violt flex flex-col  h-[20%] md:text-[1rem] md:leading-[1.7rem]  text-xl pl-[11%]"
                                : OneSevenFivePercent
                                ? "   overflow-hidden bg-violt flex flex-col  h-[20%] md:text-[1rem] md:leading-[1.7rem]  text-xl pl-[11%]"
                                : OneFivePercent
                                ? "   overflow-hidden bg-gren flex flex-col  h-[20%] md:text-[0.7rem] md:leading-[1.7rem] text-xl pl-[17%]"
                                : OneTwoFivePercent
                                ? "   overflow-hidden bg-gree flex flex-col  h-[20%]  md:text-[0.91rem] md:leading-[1.7rem] pl-[14%]"
                                : OneOneTenPercent
                                ? " overflow-hidden  flex flex-col  h-[20%] md:text-[1.11rem] md:leading-[1.7rem] text-xl pl-[11%]"
                                : " overflow-hidden bg-gree  flex flex-col  h-[20%] md:text-[1.22rem] md:leading-[1.7rem] text-xl bg-darkblu pl-[11%] "
                            }`}
                               >
                            <div className="flex justify-start text-start text-MetallicBlue ">
                              <h1 className="font-semibold leading-tight tracking-tighter border-b-2   text-MetallicBlue bg-darkorang">
                                {i18next.language === "en" && listItem.date}
                                {i18next.language === "amh" && listItem.date_amh}
                              </h1>
                              {/* <div className=''>  <hr className="w-[50%] border-b-1 text-black  border-MetallicBlue -mt-6  ml-8"/>asdfasfd</div> */}
                            </div>
                            {/* <hr className="  border  border-MetallicBlue w-[90%] mb-4" /> */}
                          </div>

                          <div className="px-2  bg-gree flex flex-col  md:justify-end md:items-end w-full h-[80%] ">
                            <div className="bg-gre pl-4 text-black  flex w-[100%] h-[80%]  gap-2 justify-center items-center">
                              {/* Ball and line icon */}
                              <div className=" flex flex-col justify-center pt-[10%] pb-[1%] pr-[1%] w-10 items-center bg-darkorang h-[100%] ">
                                <div className=" w-[0.6em] h-3 rounded-full  bg-MetallicBlue"></div>
                                <div className=" bg-MetallicBlue w-0.5 h-full flex "></div>
                              </div>

                              {/* content/event description */}
                              <div
                               className={`${
                                one
                                  ? "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%]"
                                  : TwoFiveZeroPercent
                                  ? "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%]"
                                  : TwoZeroZeroPercent
                                  ? "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%]"
                                  : OneSevenFivePercent
                                  ? "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%]"
                                  : OneFivePercent
                                  ? "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%] md:text-[0.6rem] md:leading-[1.45em]"
                                  : OneTwoFivePercent
                                  ? "  bg-lightble flex items-center text-justify justify-center h-full my-[3%] pr-[5%] md:text-[0.85rem] md:leading-[1.45em]"
                                  : OneOneTenPercent
                                  ? "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%] md:text-[0.875rem] md:leading-[1.5em]"

                                  : "  bg-lightblu flex items-center text-justify justify-center h-full my-[3%] pr-[5%] md:text-[1rem] md:leading-[1.5em]"
                              }`}
                                 >
                             
                                {/* <ShowMoreText
                                  lines={4}
                                  more="Show more"
                                  less="Show less"
                                  className="content-css"
                                  anchorClass="show-more-less-clickable"
                                  expanded={false}
                                  width={280}
                                  truncatedEndingComponent={"... "}
                                > */}
                                {i18next.language === "en" && listItem.event}
                                {i18next.language === "amh" &&
                                  listItem.event_amh}
                                {/* </ShowMoreText> */}
                              </div>
                            </div>

                            <div class="bg-darkgreen flex shadow-md hover:shadow-xl w-full overflow-hidden items-center justify-center h-[20%]">
                              <div class="flex justify-center text-white text-xl">
                                <p>
                                  {" "}
                                  {i18next.language === "en" && listItem.year}
                                  {i18next.language === "amh" &&
                                    listItem.year_amh}
                                </p>
                              </div>
                            </div>

                            {/* <div></div> */}
                          </div>

                          {/* 
                          <div className="relative bottom-20">
                            <div className="absolute h-px rotate-90 bg-MetallicBlue w-14 bottom-1 -left-3"></div>

                            <div className="relative w-3 h-3 rounded-full bottom-7 left-2 bg-MetallicBlue"></div>
                          </div> */}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div class="container py-10 px-10 mx-0 min-w-full flex flex-col items-center text-2xl">
                  <div className="flex items-center justify-between"></div>

                  <div></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex">
              <div className="flex flex-col gap-5">
                <div class="overflow-hidden  mt-8 z-10 flex ">
                  
                  <div className="z-20 flex flex-col items-center justify-center h-full pb-10 ml-16">
                    <div className="w-3 h-3 -ml-[1px] rounded-full bg-MetallicBlue"></div>
                    <div className="h-full bg-MetallicBlue border-[1px] border-MetallicBlue"></div>
                    <div className="w-3 h-3 ml-[1px] rounded-full bg-MetallicBlue"></div>
                  </div>

                  <div class="antialiased z-30  mb-10 -ml-10">
                    <div class=" mx-auto">
                      {list.map((listItem, index) => (
                        <div
                          class={`${index === 0 ? "" : ""} ${
                            index === 1 ? "" : ""
                          } `}
                        >
                          {/* <a href="" class={`${index % 2 ? "bg-green" : " bg-darkgreen"} block shadow-md hover:shadow-xl w-full overflow-hidden`}> */}

                          <div class=" overflow-hidden ">
                            <div className="flex justify-start pt-8 pr-12 text-base text-start text-MetallicBlue ">
                              <div className="flex font-semibold  text-MetallicBlue w-[100%] px-3 mb-2 bg-darkgreen z-10">
                                <h2 className="pr-16 text-white">
                                  {listItem.year}
                                </h2>
                                <h2 className="pl-5">{listItem.date}</h2>
                              </div>
                              {/* <div className=''>  <hr className="w-[50%] border-b-1 text-black  border-MetallicBlue -mt-6  ml-8"/>asdfasfd</div> */}
                            </div>
                          </div>

                          <div className="px-4 text-sm ">
                            <p className="pl-16 tracking-tighter text-left text-black  pr-7">
                              {listItem.event}
                            </p>
                            <div class="w-full p-300 ">
                              <div class="bg-darkgreen block shadow-md hover:shadow-xl w-full overflow-hidden"></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Pilot />
        </>
      ) : (
        <></>
      )}
    </>
  );
};

export default History;
