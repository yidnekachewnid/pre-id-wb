import React from "react";
import Button from "./button";
import { useTranslation } from "react-i18next";

const ButtonDropDown = () => {
    const { i18n } = useTranslation();
    const [open, setOpen] = React.useState(false);
    const drop = React.useRef(null);
    function handleClick(e) {
        if (!e.target.closest(`.${drop.current.className}`) && open) {
            setOpen(false);
        }
    }
    function changeLanguage(lang) {
        i18n.changeLanguage(lang);
    }
    React.useEffect(() => {
        document.addEventListener("click", handleClick);
        return () => {
            document.removeEventListener("click", handleClick);
        };
    });
    const languageOptions = [
        {
            value: "en",
            name: "English",
        },
        {
            value: "amh",
            name: "አማርኛ",
        },
        {
            value: "or",
            name: "Afaan Oromo",
        },
        {
            value: "so",
            name: "Af-Soomaali",
        },
        {
            value: "tgr",
            name: "ትግርኛ",
        },
        {
            value: "afar",
            name: "Afaregna",
        },
        {
            value: "sid",
            name: "Sidaamu Afoo",
        },
    ];
    return (
        <div
            className='dropdown'
            ref={drop}
            style={{
                position: "relative",
                margin: "16px",
                width: "auto",
                display: "inline-block",
                zIndex: "40",
            }}
        >
            <Button onClick={() => setOpen((open) => !open)} />
            {open && (
                <div className='absolute w-56 h-auto shadow'>
                    <ul className='absolute  w-auto pt-1 text-white dropdown-menu'>
                        {languageOptions.map((languageItem) => (
                            <li
                                key={languageItem.value}
                                className='block px-4 py-2 font-semibold whitespace-no-wrap border-b-2 rounded-t rounded-b cursor-pointer w-32 min-w-fit bg-darkblue/50 hover:bg-green/80 hover:text-MetallicBlue border-white/20'
                                onClick={() => {
                                    setOpen(false);
                                    changeLanguage(languageItem.value);
                                    localStorage.setItem(
                                        "LanguageState",
                                        JSON.stringify(languageItem.value)
                                    );
                                }}
                            >
                                {languageItem.name}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ButtonDropDown;
