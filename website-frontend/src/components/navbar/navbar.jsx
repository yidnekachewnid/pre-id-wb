import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo_white.png";
import ButtonDropDown from "../dropdown/buttonDropDown";
import "./navbar.css";
import { useScrollPosition } from "../../hooks/useScrollPosition";
import { useTranslation } from "react-i18next";
import { navbarData } from "./navbarData";

const TopBar = () => {
    const { t } = useTranslation();
    const scrollPosition = useScrollPosition();

    const navigate = useNavigate();
    const location = useLocation();
    const [openSubMenu, setOpenSubMenu] = useState("");
    const filterPathname = (pathNameToBeFiltered) => {
        const filteredPathName = pathNameToBeFiltered
            .replace("/", "")
            .toLowerCase();

        return filteredPathName;
    };
    return (
        <nav
            className={`${scrollPosition > 0 ? "bg-MetallicBlue" : ""}
                fixed w-full flex justify-between items-center pb-1 z-50 transition-shadow font-barlow`}
            onMouseLeave={() => {
                setOpenSubMenu("");
            }}
        >
            <div className='flex gap-2 '>
                <div className='flex px-5 py-2'>
                    <img
                        src={logo}
                        alt='National Id logo'
                        className='left-0 h-16 w-23 md:object-scale-down md:h-18 hover:cursor-pointer'
                        onClick={() => navigate("/")}
                    ></img>

                    <ButtonDropDown />
                </div>
            </div>

            <div className='justify-end items-center mt-3 mr-10 flex gap-7 text-lg font-semibold'>
                {navbarData.map((navData, index) => (
                    <div
                        key={navData.name}
                        className={`relative text-white flex gap-2 items-center text-[16px]`}
                        onMouseEnter={() => {
                            setOpenSubMenu(navData.name);
                        }}
                    >
                        <Link
                            key={index}
                            to={`${navData.path}`}
                            className={`${
                                location.pathname === navData.path
                                    ? "underline decoration-offset-4 decoration-[#00f7c7] decoration-4 decoration-offset-4 "
                                    : ""
                            }`}
                        >
                            {t(navData.name)}
                        </Link>

                        {navData.subMenu !== undefined &&
                        navData.subMenu !== null ? (
                            <svg
                                className='fill-current h-4 w-4'
                                xmlns='http://www.w3.org/2000/svg'
                                viewBox='0 0 20 20'
                            >
                                <path d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z' />{" "}
                            </svg>
                        ) : null}

                        {filterPathname(openSubMenu) ===
                        filterPathname(navData.name) ? (
                            <div className='absolute top-8 text-black flex flex-col gap-0.5 w-fit min-w-full bg-MetallicBlue/20'>
                                {navData?.subMenu?.map((subMenuItem) => {
                                    return (
                                        <Link
                                            key={subMenuItem.id}
                                            to={`${subMenuItem.path}`}
                                            className='w-full bg-MetallicBlue/90 text-white hover:text-MetallicBlue text-normal text-center px-7 hover:scale-110 hover:bg-[#00f7c7]/90'
                                        >
                                            {t(subMenuItem.name)}
                                        </Link>
                                    );
                                })}
                            </div>
                        ) : null}
                    </div>
                ))}
            </div>
        </nav>
    );
};
export default TopBar;
