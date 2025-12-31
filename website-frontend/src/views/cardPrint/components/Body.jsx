import React from "react";
import SmallFooter from "../../../components/footer/smallFooter";
import Hero from "./Hero";
import EthioPostLocation from "./EthioPostMap";

const Body = () => {
    return (
        <div className='relative'>
            <Hero />
            <EthioPostLocation />
            <SmallFooter />
        </div>
    );
};

export default Body;
