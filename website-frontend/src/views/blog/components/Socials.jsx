import { Facebook, Twitter, Youtube } from "lucide-react";
import Social from "./Social";
const Socials = () => {
    const socialsData = [
        {
            icon: <Facebook size={18} />,
            name: "Facebook",
            action: "Like",
            link: "facebook.com",
        },
        {
            icon: <Twitter size={18} />,
            name: "Twitter",
            action: "Follow",
            link: "x.com",
        },
        {
            icon: <Youtube size={18} />,
            name: "Youtube",
            action: "Subscribe",
            link: "youtube.com",
        },
    ];
    return (
        <div className='space-y-5'>
            <div className='border-b border-[#09384f] '>
                <p className='bg-[#09384f] max-w-fit text-white px-5'>
                    Stay Connected
                </p>
            </div>
            <div className='space-y-3'>
                {socialsData.map((social) => (
                    <Social
                        key={social.name}
                        icon={social.icon}
                        name={social.name}
                        link={social.link}
                        action={social.action}
                    />
                ))}
            </div>
        </div>
    );
};

export default Socials;
