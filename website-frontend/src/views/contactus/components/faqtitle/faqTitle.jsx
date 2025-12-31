import { useState } from "react";
import { Animate } from "../../../../hooks/animations";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { useMediaQuery } from "react-responsive";
import faqIcon from "../../../../assets/6-01.svg";
import SearchIcon from "@mui/icons-material/Search";
import parser from "react-html-parser";
const FaqTitle = ({ handleSearchFaq }) => {
    // const listOld = useSelector(getFaq);
    const list = [
        {
            question:
                "<p>What is the difference between Fayda digital ID and Kebele ID?</p>",
            answer: "<p>The Fayda Digital ID does not replace the Kebele ID. The Kebele ID is issued by local district administrations, whereas the Fayda Digital ID serves as a national identification system that allows individuals to verify their identity by providing personal information. If such information is unavailable, individuals can register and authenticate their identity with the support of a witness. Fayda Digital ID functions as a foundational identity verification tool, while the Kebele ID is a functional ID (It is proof of residency and is used to get services that require being a resident of the district). In the future, by integrating these two identification systems and ensuring the quality and accuracy of citizen information, they will collectively enhance the delivery of residency services provided by sub-city, district, and kebele administrations in an efficient and inclusive manner.</p>",
            type: "FAQ",
            number: 22,
            question_amh:
                "<p>የፋይዳ ዲጂታል መታወቂያ እና የቀበሌ መታወቂያ ያላቸው ልዩነት?<br />\r\n&nbsp;</p>",
            answer_amh:
                "<p>የፋይዳ ዲጅታል መታወቂያ የቀበሌ መታወቂያን አይተካም። የቀበሌ መታወቂያ የሚሰጡት በአካባቢ &nbsp;ወረዳ አስተዳደር ሲሆን የፋይዳ ዲጂታል መታወቂያ በአገር አቀፍ ደረጃ አንድ ግለሰብ እሱነቱን የሚገልፅ መረጃ በማቅረብ እንዲሁም መረጃ ባይኖረው በምስክር ተመዝግቦ እራሱን የሚያሳውቅበት ብሔራዊ መታወቂያ ነው። የፋይዳ ዲጂታል መታወቂያ ማንነትን የሚያረጋግጥ መሠረታዊ መታወቂያ ሲሆን የቀበሌ መታወቂያ ግን ተግባራዊ መታወቂያ (የነዋሪነት ማረጋገጫ ሲሆን በወረዳው ነዋሪ መሆንን የሚጠይቁ አገልግሎቶችን ለማግኘት ያገለግላል።) ወደፊት እነዚህን ሁለት መታወቂያዎች እጅ ለእጅ ተያይዘው እንዲሰሩ በማድረግ እና እንዲሁም የዜጎች የመረጃ ጥራት እና ትክክለኝነት ተጠብቆ በክፍለ ከተማ፣ ወረዳ እና ቀበሌ የሚሰጡ የተለያዩ የነዋሪነት አገልግሎቶችን በተቀላጠፋ እና አካታች በሆነ መልኩ እንዲገለግሉ ያስችላል።</p>\r\n\r\n<p>&nbsp;</p>",
            question_om: "",
            answer_om: "",
            question_ti: "",
            answer_ti: "",
            question_aa: "",
            answer_aa: "",
            question_sid: "",
            answer_sid: "",
        },
        {
            question: "<p>Registration for citizens living abroad?</p>",
            answer: "<p>We are currently in the development phase of a technology aimed at enabling Ethiopians residing abroad to register their digital identity. Your patience during this process is greatly appreciated.<br />\r\n&nbsp;</p>",
            type: "FAQ",
            number: 21,
            question_amh:
                "<p>የፋይዳ ዲጂታል መታወቂያ ምዝገባ ከሀገር ወጪ ለሚገኙ &nbsp;ዜጎች<br />\r\n&nbsp;</p>",
            answer_amh:
                "<p>በውጭ የሚኖሩ ኢትዮጵያውያን ዲጂታል መታወቂያ የሚመዘገቡበት ቴክኖሎጂ በመገንባት ላይ ነን።እባክዎን በትዕግስት እንዲጠብቁን በትህትና እንጠይቃለን።<br />\r\n&nbsp;</p>",
            question_om: "",
            answer_om: "",
            question_ti: "",
            answer_ti: "",
            question_aa: "",
            answer_aa: "",
            question_sid: "",
            answer_sid: "",
        },
        {
            question: "<p>How to track card order?</p>",
            answer: '<p>You may monitor the status of your card and obtain your receipt by visiting our website at <a href="http://id.et/card"><span style="color:#3498db">id.gov.et/card</span></a>, selecting the &quot;Track your order&quot;&nbsp;<span style="color:#000000">and receipt option and by inserting your FAN in the&nbsp; space provided.</span></p>',
            type: "FAQ",
            number: 20,
            question_amh:
                '<p><span style="color:#000000">የፋይዳ ዲጂታል መታወቂያ የያዝኩትን&nbsp; ካርድ እንዴት መከታተል እችላለው?</span></p>',
            answer_amh:
                '<p>ወደ ድረገፃችን <a href="http://id.et/card"><span style="color:#3498db">id.gov.et/card</span></a> ላይ በመግባት &quot;&nbsp;<span style="color:#000000">የካርድ ትእዛዞን ለመከታተል</span> &quot; የሚለውን አማራጭ በመንካት በሚመጣሎት ክፍት ቦታ ላይ የእርስዎን FAN በማስገባት የካርድዎ ህትመት ምን ደረጃ ላይ እንደደረሰ እና የክፍያ ደረሰኝ መመልከት ይችላሉ።</p>',
            question_om: "",
            answer_om: "",
            question_ti: "",
            answer_ti: "",
            question_aa: "",
            answer_aa: "",
            question_sid: "",
            answer_sid: "",
        },
        {
            question: "<p>Update of Demographic Data?</p>",
            answer: "<p>You can update your information in person at selected update centers with supporting documentation. Visit id.gov.et/updatecenters to view update centers.</p>\r\n\r\n<p>&nbsp;</p>",
            type: "FAQ",
            number: 19,
            question_amh: "<p>የስነ ሕዝብ መረጃ ማስተካከያ &nbsp;</p>",
            answer_amh:
                "<p>በምዝገባ ቅጽ ላይ ከሞሉት መረጃዎች ውጪ ማስተካከል ከፈለጉ በተመረጡ የመረጃ ማስተካከያ ጣቢያዎች በአካል አጋዥ ህጋዊ ሰነድ ይዘው በመሄድ መረጃዎን ማድስ ይችላሉ። የመረጃ ማስተካከያ ጣቢያዎችን ለማየት id.gov.et/updatecenters ይጎብኙ።</p>",
            question_om: "<p>Update of Demographic Data</p>",
            answer_om:
                "<p>You can update your information in person at selected update centers with supporting documentation. Visit id.gov.et/updatecenters to view update centers.</p>",
            question_ti: "<p>የስነ ሕዝብ መረጃ ማስተካከያ &nbsp;</p>",
            answer_ti:
                "<p>በምዝገባ ቅጽ ላይ ከሞሉት መረጃዎች ውጪ ማስተካከል ከፈለጉ በተመረጡ የመረጃ ማስተካከያ ጣቢያዎች በአካል አጋዥ ህጋዊ ሰነድ ይዘው በመሄድ መረጃዎን ማድስ ይችላሉ። የመረጃ ማስተካከያ ጣቢያዎችን ለማየት id.gov.et/updatecenters ይጎብኙ።</p>",
            question_aa: "<p>Update of Demographic Data</p>",
            answer_aa:
                "<p>You can update your information in person at selected update centers with supporting documentation. Visit id.gov.et/updatecenters to view update centers.</p>",
            question_sid: "<p>Update of Demographic Data</p>",
            answer_sid:
                "<p>You can update your information in person at selected update centers with supporting documentation. Visit id.gov.et/updatecenters to view update centers.</p>",
        },
    ];
    const { t } = useTranslation();
    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });
    const [activeButtonIndex, setActiveButtonIndex] = useState(0);
    return (
        <>
            {isDesktopOrLaptop ? (
                <div className='flex flex-col items-center justify-center gap-10 p-6 pt-20 md:px-10 lg:px-20'>
                    <div className='flex flex-col items-center'>
                        <div className='w-full '>
                            <h1 className='mb-1 text-4xl font-semibold text-left md:text-5xl text-MetallicBlue '>
                                {t("faq-title")}
                            </h1>
                        </div>
                        <div className='relative w-full'>
                            <hr className='absolute w-full mb-10 border-gray-500 border-b-1' />
                            <hr className='absolute left-0 w-1/5 mb-10 border-b-4 md:w-1/4 border-green' />
                        </div>

                        <p className='my-6 text-xl font-normal text-left text-black md:text-2xl '>
                            {t("faq-desc")}
                        </p>

                        <div className='flex flex-col items-center self-center justify-center w-full gap-10 px-10 mt-4 md:flex-row md:gap-20'>
                            <a
                                // href='https://register.fayda.et/#/faq'
                                className='w-full md:w-auto'
                            >
                                <div
                                    className={`${
                                        activeButtonIndex === 1
                                            ? "text-MetallicBlue shadow-[5px_12px_50px_-14px_rgb(0,0,0,0.3)]"
                                            : "bg-MetallicBlue text-green"
                                    } flex gap-6 md:gap-8  mt-10 place-items-center rounded-xl p-6 md:p-8 text-center hover:cursor-pointer scale-110 hover:scale-105 transition-all ease-out duration-300`}
                                    onClick={() => {
                                        setActiveButtonIndex(1);
                                    }}
                                >
                                    <div className='absolute left-0 flex flex-col items-start justify-start w-0 h-0 transition-all duration-300 ease-out group-hover:w-full group-hover:h-full bg-lightblue rounded-xl'></div>
                                    <Animate.FadeUp>
                                        <img
                                            src={faqIcon}
                                            alt='vision Icon'
                                            className='w-28 md:w-40 rounded-full border-white border-2 p-0.5'
                                        ></img>
                                    </Animate.FadeUp>
                                    <div className='flex flex-col'>
                                        <Animate.FadeUp>
                                            <h5 className='relative mb-2 text-xl font-bold text-left transition-all duration-300 ease-out cursor-pointer md:text-2xl '>
                                                {t("faq-card2")}
                                            </h5>
                                        </Animate.FadeUp>
                                        <Animate.FadeUp>
                                            <p className='relative text-base font-medium text-left text-white md:text-sm '>
                                                {t("faq-card-desc2")}
                                            </p>
                                        </Animate.FadeUp>
                                    </div>
                                </div>
                            </a>

                            <div className='bg-[#f6db9f] lg:w-[30%] h-full 2md:w-full w-full place-items-center rounded-xl  md:p-8 shadow-[5px_12px_50px_-14px_rgb(0,0,0,0.3)] b-'>
                                <Animate.FadeUp>
                                    <h5 className='p-2 mb-2 text-xl font-bold text-left md:text-2xl '>
                                        {t("faq-popular-questions")}
                                    </h5>
                                </Animate.FadeUp>
                                <Animate.FadeUp>
                                    <ul className='gap-4 place-items-center'>
                                        {list
                                            .slice(0, 4)
                                            .map((listItem, key) => (
                                                <a
                                                    href={`/faq${listItem.number}`}
                                                    key={key}
                                                >
                                                    <>
                                                        <li className='p-2 text-base font-light text-gray-500 md:text-lg  hover:text-lightblue/100'>
                                                            {i18next.language ===
                                                                "en" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question,
                                                                    }}
                                                                />
                                                            )}
                                                            {i18next.language ===
                                                                "so" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question,
                                                                    }}
                                                                />
                                                            )}
                                                            {i18next.language ===
                                                                "amh" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question_amh,
                                                                    }}
                                                                />
                                                            )}
                                                            {i18next.language ===
                                                                "afar" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question,
                                                                    }}
                                                                />
                                                            )}{" "}
                                                            {i18next.language ===
                                                                "tgr" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question,
                                                                    }}
                                                                />
                                                            )}
                                                            {i18next.language ===
                                                                "sid" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question,
                                                                    }}
                                                                />
                                                            )}
                                                            {i18next.language ===
                                                                "or" && (
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: listItem.question,
                                                                    }}
                                                                />
                                                            )}
                                                        </li>
                                                        <hr className='' />
                                                    </>
                                                </a>
                                            ))}
                                    </ul>
                                </Animate.FadeUp>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // Mobile Version
                <>
                    <div className='bg-[#f6db9f] text-MetallicBlue shadow-md rounded-md p-8 sm:p-8 md:p-12 lg:p-16'>
                        <h2 className='text-xl font-bold text-left md:text-2xl lg:text-4xl '>
                            {t("faq-popular-questions")}
                        </h2>
                        {list.slice(0, 4).map((listItem, key) => (
                            <div
                                key={key}
                                className='pt-4 border-b border-gray-200'
                            >
                                <a href={`/faq${listItem.number}`} key={key}>
                                    <h3 className='text-lg font-normal sm:text-xl md:text-2xl lg:text-3xl '>
                                        {i18next.language === "en" &&
                                            parser(listItem.question)}
                                        {i18next.language === "so" &&
                                            parser(listItem.question)}
                                        {i18next.language === "amh" &&
                                            parser(listItem.question_amh)}
                                        {i18next.language === "tgr" &&
                                            parser(listItem.question)}
                                        {i18next.language === "sid" &&
                                            parser(listItem.question)}
                                        {i18next.language === "or" &&
                                            parser(listItem.question)}
                                        {i18next.language === "afar" &&
                                            parser(listItem.question)}
                                    </h3>
                                </a>
                            </div>
                        ))}
                    </div>
                    <div className='flex items-center w-full h-full gap-4 px-5 align-middle bg-MetallicBlue'>
                        <div className='relative bg-white rounded-3xl  w-[60%] my-3'>
                            <input
                                onChange={(e) => handleSearchFaq(e)}
                                className='block w-full py-1 pl-3 pr-10 text-base text-gray-500 placeholder-gray-400 border border-gray-300 appearance-none rounded-3xl placeholder:text-center focus:border-blue-500 focus:outline-none'
                                type='text'
                                placeholder='Search your questions'
                            />
                            <SearchIcon className='absolute flex items-center justify-center w-10 h-full text-gray-500 pointer-events-none top-2 right-2 opacity-40' />
                        </div>
                    </div>
                </>
            )}
        </>
    );
};
export default FaqTitle;
