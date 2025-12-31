import React, { useState } from "react";
import parser from "html-react-parser";
import i18next from "i18next";
import {
    Accordion,
    AccordionItem,
    AccordionItemButton,
    AccordionItemPanel,
} from "react-accessible-accordion";
import "./accordionStyle.css"; // import the styles


const FaqAccordion = ({faq, index}) => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <Accordion className='my-accordion' allowZeroExpanded >

                <AccordionItem key={index}>
                    <AccordionItemButton>
                        <div className='flex items-center justify-between'>
                            <div className='flex mr-5 pr-10'>
                                <p
                                    className='font-semibold text-base text-1xl '
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            i18next.language === "en"
                                                ? faq?.question
                                                : i18next.language === "amh"
                                                ? faq.question_amh
                                                : "",
                                    }}
                                ></p>
                            </div>
                        </div>
                    </AccordionItemButton>
                    <AccordionItemPanel>
                        <div className={`accordion__panel  ${activeIndex === index ? "opacity-0" : "opacity-100"}`}>
                        <p className='text-gray-600'>
                            {i18next.language === "en"
                                ? parser(faq.answer)
                                : i18next.language === "amh"
                                ? parser(faq.answer_amh)
                                : ""}
                        </p>
                        </div>
                    </AccordionItemPanel>
                </AccordionItem>
        </Accordion>
    );
};

export default FaqAccordion;