import { FaVk } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import {
    Button,
    Typography,
} from "@material-tailwind/react";
import cc from 'classcat';
import { Link } from "react-router-dom";


const subLinks = [
    {
        title: 'Suppport',
        url: '/support',
    },
    {
        title: 'Info',
        url: '/info',
    },
    {
        title: 'Policy',
        url: '/policy',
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
        // TODO: Совместить в один блок, а не в два разных
        <div className={cc([styles, " bg-vertex md:rounded-t-lg"])}>
            {/* Desctop */}
            <div className="hidden md:flex w-full px-5 justify-between py-10 ">
                <div className="text-left w-1/4 flex flex-col gap-2.5">
                    <Typography variant='h4'>About Us</Typography>
                    <Typography className='text-justify'>
                        Lorem ipsum odor amet, consectetuer adipiscing elit. Et justo hac mollis  massa, penatibus magna sed euismod. Afusce egestas, elementum lacinia  montes sem at.
                    </Typography>
                    <div className="">
                        <Button className='bg-ui-kit text-dark rounded-lg'>
                            Разработчики
                        </Button>
                    </div>
                </div>
                <div className="w-1/4 flex flex-col gap-2">
                    {
                        subLinks.map((item, idx) => {

                            return (
                                <div key={idx} className="border-b-2 border-gray-300">
                                    <Link to={item.url}>
                                        <Typography variant='paragraph' color="white">
                                            {item.title}
                                        </Typography>
                                    </Link>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="flex gap-4">
                    {
                        socials.map((item, idx) => {
                            const Icon = item.icon

                            return (
                                <a key={idx} href={item.link}>
                                    <Icon className='fill-ui-kit w-10 h-10' />
                                </a>
                            )
                        })
                    }
                </div>
            </div>

            {/* Mobile */}
            <div className="md:hidden w-full p-4">
                <div className="py-6 flex flex-col gap-6">
                    <div className="text-left flex flex-col gap-2.5">
                        <Typography variant='h5'>About Us</Typography>
                        <Typography variant="small" className='text-justify'>
                            Lorem ipsum odor amet, consectetuer adipiscing elit. Et justo hac mollis  massa, penatibus magna sed euismod. Afusce egestas, elementum lacinia  montes sem at.
                        </Typography>
                        <div className="">
                            <Button className='bg-ui-kit text-dark rounded-lg'>
                                Разработчики
                            </Button>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        {
                            subLinks.map((item, idx) => {

                                return (
                                    <div key={idx} className="border-b-2 border-gray-300">
                                        <Link to={item.url}>
                                            <Typography variant='paragraph' color="white">
                                                {item.title}
                                            </Typography>
                                        </Link>
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className="flex gap-4">
                        {
                            socials.map((item, idx) => {
                                const Icon = item.icon

                                return (
                                    <a key={idx} href={item.link}>
                                        <Icon className='fill-ui-kit w-10 h-10' />
                                    </a>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer