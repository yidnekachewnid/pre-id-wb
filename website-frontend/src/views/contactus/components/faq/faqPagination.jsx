import { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FaqAccordion from "./faqAccordion";
import ReactPaginate from "react-paginate";
import "./faqpagestyle.css";

const FaqPagination = ({ faqs }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [screenWidth, setScreenWidth] = useState(window.screen.width);
    window.addEventListener("resize", () => {
        setScreenWidth(window.screen.width);
    });

    const itemPerPage = 8; // number of FAQs to show in each page
    const pages = [];
    for (let i = 0; i < faqs.length; i += itemPerPage) {
        let page = faqs.slice(i, i + itemPerPage);
        pages.push(page);
    }

    const handlePageChange = (event) => {
        setCurrentPage(event.selected);
    };

    // to handle the active accordion

    return (
        <>
            <div className='grid gap-1/2 relative w-full mt-10'>
                {pages[currentPage]?.map((faq, index) => (
                    <div key={index} className='flex items-stretch'>
                        <div className='w-full h-full text-left flex-1 p-2 '>
                            <FaqAccordion faq={faq} index={index} />
                        </div>
                    </div>
                ))}
            </div>
            <ReactPaginate
                marginPagesDisplayed={2}
                pageCount={pages.length}
                previousLabel='⟪'
                nextLabel='⟫'
                breakLabel='...'
                breakClassName='break'
                breakLinkClassName='break break-link'
                onPageChange={handlePageChange}
                containerClassName='paginate-container'
                pageClassName='page'
                pageLinkClassName='page-link'
                activeClassName='active-page'
                previousClassName='previous-button'
                nextClassName='next-button'
            />
        </>
    );
};

export default FaqPagination;
