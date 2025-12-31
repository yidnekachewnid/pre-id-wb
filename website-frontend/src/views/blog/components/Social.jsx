const Social = ({ icon, name, link, action }) => {
    return (
        <div className='flex items-center justify-between'>
            <div className='flex gap-2'>
                <div
                    className={`text-white ${
                        name === "Facebook" ? "bg-blue-700 p-1" : ""
                    } ${name === "Twitter" ? "bg-blue-400 p-1" : ""}
                    ${name === "Youtube" ? "bg-red-700 p-1" : ""} rounded-md`}
                >
                    {icon}
                </div>
                <div>{name}</div>
            </div>
            <a
                href={"https://" + link}
                target='_blank'
                rel='noreferrer'
                className='w-[100px] px-4 py-1 rounded-full border text-center'
            >
                <p>{action}</p>
            </a>
        </div>
    );
};

export default Social;
