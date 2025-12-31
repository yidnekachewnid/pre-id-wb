import { useState } from "react";

const Categories = () => {
    const [Categories, setCategories] = useState([
        "BioMetrics",
        "Demographic Data",
        "BioMetrics",
        "Demographic Data",
        "BioMetrics",
        "Demographic Data",
    ]);
    return (
        <div className='space-y-2'>
            <p className='text-lg font-semibold'>Discover More Categories</p>
            <div className='grid grid-cols-2 gap-2'>
                {Categories.map((category, index) => (
                    <button
                        key={index}
                        className='rounded-md px-3 py-1 bg-gray-100 w-full min-w-fit'
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Categories;
