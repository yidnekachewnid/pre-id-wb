import SearchInput from "./SearchInput";
import HeroBanner from "../../../assets/HeroBanner.jpg";
import { useState } from "react";
const sortConfig = ["Latest", "Name", "Date"];
const Hero = () => {
    const [sort, setSort] = useState("Latest");

    return (
        <div
            style={{ backgroundImage: `url(${HeroBanner})` }}
            className='flex bg-cover px-5 md:h-[400px] md:px-[10%] xl:px-[10%] w-full gap-5 '
        >
            <div className='flex flex-col py-10 gap-5 text-white place-self-end'>
                <p className='text-6xl font-semibold'>
                    NID <span className='text-[#47f4c7]'>Blog</span>
                </p>

                <p className='text-lg'>
                    The Fayda IDMS is the central Foundational ID Managment
                    system that integrates with many other external
                    Identification System(ABIS) alternatives, and card printing
                    services. The Fayda IDMS is the central Foundational ID
                    Managment system that integrates with many other external
                    identification System(ABIS) alternatives, and card printing
                    services
                </p>
                <div className='flex flex-col md:flex-row gap-10'>
                    <SearchInput />
                    <div className='flex gap-8 text-black md:text-white font-semibold text-lg'>
                        {sortConfig.map((sortItem) => (
                            <button
                                onClick={() => setSort(sortItem)}
                                key={sortItem}
                                className={`${
                                    sort === sortItem
                                        ? "underline underline-offset-4 decoration-4 decoration-[#47f4c7]"
                                        : ""
                                }`}
                            >
                                {sortItem}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
