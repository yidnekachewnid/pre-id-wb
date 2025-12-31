import React from "react";

const PrinciplesCardmobile = ({ card1, card2 }) => {
    return (
        <>
            <div className='flex flex-col justify-center items-center mx-4 my-5'>
                <div class='p-4 mb-3 bg-grey '>
                    <h2 class='text-6xl text-green font-black  mb-4 text-right'>
                        {card1.key}
                    </h2>
                    <h3 class='text-2xl text-MetallicBlue font-bold  relative pb-2 mb-4 text-right'>
                        {card1.title}
                        <span class='absolute bottom-0 left-0 w-1/4 h-px bg-MetallicBlueDark'></span>
                        <span class='absolute bottom-0 left-1/4 w-3/4 h-px bg-MetallicBlue'></span>
                    </h3>
                    <p class='text-right text-MetallicBlue  ml-20'>
                        {card1.content}.{" "}
                    </p>
                </div>
                {/* <div class="border h-40 opacity-30 mx-4 "></div> */}
                <div class='p-4 bg-grey '>
                    <h2 class='text-6xl text-green font-black  mb-4'>
                        {card2.key}
                    </h2>
                    <h3 class='text-2xl text-MetallicBlue font-bold  relative pb-2 mb-4 '>
                        {card2.title}
                        <span class='absolute bottom-0 left-0 w-1/4 h-px bg-MetallicBlueDark'></span>
                        <span class='absolute bottom-0 left-1/4 w-3/4 h-px bg-MetallicBlue'></span>
                    </h3>
                    <p class='text-justify text-MetallicBlue  mr-20'>
                        {card2.content}.{" "}
                    </p>
                </div>
            </div>
        </>
    );
};
export default PrinciplesCardmobile;
