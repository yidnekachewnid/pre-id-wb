import React, { useEffect } from "react";
import Blogs from "./components/Blogs";
import Hero from "./components/Hero";
import { useDispatch } from "react-redux";
import { getBlogList } from "../../redux/actions/blogActions";
const BlogContainer = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        // const timer = setTimeout(() => {
        //   setIsLoading(false);
        // }, 10000);

        // Group the dispatch calls based on their functionality
        const dataDispatches = [dispatch(getBlogList())];

        // Execute the dispatch calls in parallel
        Promise.all(dataDispatches)
            .then(() => {
                setIsLoading(false);
                // Do something after all the dispatch calls have completed
            })
            .catch((error) => {
                // Handle any errors that occur during the dispatch calls
            });

        // return () => {
        //   clearTimeout(timer);
        // };
    }, [dispatch]);
    return (
        <div className=''>
            <Hero />
            <Blogs />
        </div>
    );
};

export default BlogContainer;
