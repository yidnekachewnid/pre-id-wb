import { useMemo, useRef, useState } from "react";
import Categories from "./Categories";
import Socials from "./Socials";
import Blog from "./Blog";
import Pagination from "@mui/material/Pagination";
import { useSelector } from "react-redux";
import { getBlog } from "../../../redux/selectors";

const Blogs = ({}) => {
    const data = useSelector(getBlog);
    // const [data, setData] = useState([
    //     {
    //         profile: "https://source.unsplash.com/1000x1000?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporate governaace failure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "22 mins",
    //             category: "governance",
    //             published: "nov 12",
    //             favorite: false,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1000?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1001?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "Lorem ipsum dolor sit amet conssectetur adipisicing elit. Quis cupiditate harum accusamus quae corporis aperiam voluptatibus alias maiores porro natus.",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "12 mins",
    //             category: "BioMetrics",
    //             published: "nov 11",
    //             favorite: true,
    //         },
    //         bookmarked: true,
    //         cover: "https://source.unsplash.com/1000x1010?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1002?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporatae governsace failure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "5 mins",
    //             category: "governance",
    //             published: "nov 13",
    //             favorite: true,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1001?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1000?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporate governace faildure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "22 mins",
    //             category: "governance",
    //             published: "nov 12",
    //             favorite: false,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1000?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1001?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "Lorem ipsum dolora sit amet consectetur adipisicing elit. Quis cupiditate harum accusamus quae corporis aperiam voluptatibus alias maiores porro natus.",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "12 mins",
    //             category: "BioMetrics",
    //             published: "nov 11",
    //             favorite: true,
    //         },
    //         bookmarked: true,
    //         cover: "https://source.unsplash.com/1000x1010?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1002?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporatdsaae governace failure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "5 mins",
    //             category: "governance",
    //             published: "nov 13",
    //             favorite: false,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1001?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1001?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "Lorem ipasdsum dolor sit amet consectetur adipisicing elit. Quis cupiditate harum accusamus quae corporis aperiam voluptatibus alias maiores porro natus.",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "12 mins",
    //             category: "BioMetrics",
    //             published: "nov 11",
    //             favorite: true,
    //         },
    //         bookmarked: true,
    //         cover: "https://source.unsplash.com/1000x1010?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1002?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporasdsadasdatae governace failure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "5 mins",
    //             category: "governance",
    //             published: "nov 13",
    //             favorite: false,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1001?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1001?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "Lorem ipsudam dolor sit amet consectetur adipisicing elit. Quis cupiditate harum accusamus quae corporis aperiam voluptatibus alias maiores porro natus.",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "12 mins",
    //             category: "BioMetrics",
    //             published: "nov 11",
    //             favorite: true,
    //         },
    //         bookmarked: true,
    //         cover: "https://source.unsplash.com/1000x1010?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1002?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporatasafawqe governace failure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "5 mins",
    //             category: "governance",
    //             published: "nov 13",
    //             favorite: false,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1001?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1001?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "Lorem 2212ipsum dolor sit amet consectetur adipisicing elit. Quis cupiditate harum accusamus quae corporis aperiam voluptatibus alias maiores porro natus.",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "12 mins",
    //             category: "BioMetrics",
    //             published: "nov 11",
    //             favorite: true,
    //         },
    //         bookmarked: true,
    //         cover: "https://source.unsplash.com/1000x1010?news",
    //     },
    //     {
    //         profile: "https://source.unsplash.com/1000x1002?profile",
    //         author: "Duane Valz",
    //         blogData: {
    //             title: "The corporata42323e governace failure at the heard of sam altman's ouster from open ai",
    //             description:
    //                 "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium magnam saepe commodi molestias dolorem ullam numquam incidunt, quod quasi ex? Ab perspiciatis reprehenderit nemo quaerat, tempore placeat autem laborum deserunt sunt iste temporibus at corporis harum ipsam ullam qui quidem optio itaque ad minima delectus eius voluptates repellendus fugiat. Labore!",
    //             readTime: "5 mins",
    //             category: "governance",
    //             published: "nov 13",
    //             favorite: false,
    //         },
    //         bookmarked: false,
    //         cover: "https://source.unsplash.com/1000x1001?news",
    //     },
    // ]);
    // current page state
    const [currentPage, setCurrentPage] = useState(1);
    //changes the page thats being displayed
    const handlePageChange = (e, p) => {
        setCurrentPage(p);
        scollToRef.current.scrollIntoView();
    };
    const indexOfLastPost = currentPage * 4;
    const indexOfFirstPost = indexOfLastPost - 4;

    //used to scroll to an element once page changes with pagination
    const scollToRef = useRef();

    // memoizes the pages that are being displayed
    const displayBlogs = useMemo(() => {
        return data
            ?.slice(indexOfFirstPost, indexOfLastPost)
            .map((blog) => <Blog key={blog.blogData.title} data={blog} />);
    }, [data, indexOfFirstPost, indexOfLastPost]);

    return (
        <div className='flex flex-col items-center md:items-start md:px-[10%] xl:px-[10%] w-full py-5 gap-5 '>
            <div className='flex flex-col lg:flex-row justify-center gap-5'>
                <div
                    ref={scollToRef}
                    className='flex flex-col gap-7 md:space-y-5 w-full max-w-fit'
                >
                    {displayBlogs}
                </div>
                <div className='w-full md:max-w-fit flex flex-col gap-10 px-5 border-l'>
                    <Categories />
                    <Socials />
                </div>
            </div>
            <Pagination
                count={data.length / 4}
                variant='outlined'
                shape='rounded'
                onChange={handlePageChange}
            />
        </div>
    );
};

export default Blogs;
