import { FaVk } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import {
    Button,
    Typography,
} from "@material-tailwind/react";
import cc from 'classcat';


const subLinks = [
    {
        title: 'Suppport',
        url: '/',
    },
    {
        title: 'Info',
        url: '/',
    },
    {
        title: 'Policy',
        url: '/news/1',
    },
]

const socials = [
    {
        name: "vkontakte",
        icon: FaVk,
        link: '/',
    },
    {
        name: "telegram",
        icon: FaTelegram,
        link: '/',
    },
]

const Footer = ({ styles }) => {
    return (
        <div className={cc([styles, " bg-vertex rounded-t-lg"])}>
            <div className="w-full px-5 flex justify-between py-10 ">
                <div className="text-left w-1/4 flex flex-col gap-2">
                    <Typography variant='h4'>About Us</Typography>
                    <Typography className='text-justify'>
                        Lorem ipsum odor amet, consectetuer adipiscing elit. Et justo hac mollis  massa, penatibus magna sed euismod. Afusce egestas, elementum lacinia  montes sem at.
                    </Typography>
                    <div className="">
                        <Button className='bg-ui-kit text-dark rounded-full'>
                            More
                        </Button>
                    </div>
                </div>
                <div className="w-1/4 flex flex-col gap-2">
                    {
                        subLinks.map((item, idx) => {

                            return (
                                <div key={idx} className="border-b-2 border-gray-300">
                                    <a href={item.url}>
                                        {item.title}
                                    </a>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="flex gap-4">
                    {
                        socials.map((item, idx) => {

                            return (
                                <a key={idx} href={item.link}>
                                    <item.icon className='text-white ml-5 scale-150 origin-center' size={25} />
                                </a>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Footer