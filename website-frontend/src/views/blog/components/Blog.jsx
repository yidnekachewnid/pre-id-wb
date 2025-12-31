import { Sparkle, BookmarkPlus, BookmarkCheck } from "lucide-react";
// import { GoStar } from "react-icons/go";
const Blog = ({ data }) => {
    return (
        <div className='w-full flex flex-col-reverse xl:flex-row gap-5'>
            <div className='flex flex-col justify-between text-gray-600 px-5 md:px-0'>
                <div className='flex items-center gap-2'>
                    <div className='h-[30px] w-[30px] rounded-full overflow-hidden flex'>
                        <img
                            src={data.profile}
                            alt={data.author}
                            className='object-cover'
                            loading='lazy'
                        />{" "}
                    </div>
                    <p className='text-[0.7rem] font-bold text-black'>
                        {data.author}
                    </p>
                </div>
                <div>
                    <p className='text-lg font-bold text-black'>
                        {data.blogData.title}
                    </p>
                    <p>
                        {data.blogData.description.length >= 150
                            ? data.blogData.description.slice(0, 150) + "..."
                            : data.blogData.description}
                    </p>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center text-[11px] gap-1 capitalize'>
                        <p>{data.blogData.published}</p>
                        <div className='w-[1px] h-[1px] border border-gray-600' />
                        <p>{data.blogData.readTime}</p>
                        <div className='w-[1px] h-[1px] border border-gray-600' />
                        <div className='flex items-center gap-1'>
                            <p className='bg-gray-300 rounded-full px-3 py-.5'>
                                {data.blogData.category}
                            </p>
                            <div>
                                {data.blogData.favorite ? (
                                    <Sparkle size={14} />
                                ) : null}
                                {/* <Gostar/> */}
                            </div>
                        </div>
                    </div>
                    <button>
                        {data.bookmarked ? <BookmarkCheck /> : <BookmarkPlus />}
                    </button>
                </div>
            </div>
            <div className='flex w-full min-w-[200px] h-[260px] md:h-auto md:w-[200px] px-5 md:px-0'>
                <img
                    src={data.cover}
                    className='object-cover object-center'
                    loading='lazy'
                />
            </div>
        </div>
    );
};

export default Blog;
