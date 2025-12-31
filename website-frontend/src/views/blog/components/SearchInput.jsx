import { Search } from "lucide-react";
import { useState } from "react";
const SearchInput = () => {
    const [searchInputField, setSearchInputField] = useState("");
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        console.log("check api");
        console.log(searchInputField);
    };
    return (
        <div>
            <form className='flex items-center relative text-center bg-white w-[350px] rounded-full'>
                <input
                    placeholder='Search Blog'
                    className='w-full rounded-full text-center px-5 text-black py-1 outline-none'
                    onChange={(e) => setSearchInputField(e.target.value)}
                />
                <button
                    onClick={(e) => handleSearchSubmit(e)}
                    className='absolute right-5'
                >
                    <Search className='text-black' />
                </button>
            </form>
        </div>
    );
};

export default SearchInput;
