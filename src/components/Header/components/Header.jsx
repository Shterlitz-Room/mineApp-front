import { ReactComponent as HeaderLogo } from './../../../assets/icons/HeaderLogo.svg';
import { GiSwordsEmblem } from "react-icons/gi";
import { IoMap } from "react-icons/io5";
import { IoStatsChartSharp } from "react-icons/io5";
import { FaCircleUser } from "react-icons/fa6";
import { IoMdExit } from "react-icons/io";
import {
    Button,
    IconButton,
} from "@material-tailwind/react";
import { LuMenu } from "react-icons/lu";
import { CgClose } from "react-icons/cg";
import { useState } from "react";
import cc from "classcat";
import { Link } from "react-router-dom";
import AuthForm from './AuthForm';
import UserPanelStore from '../store/userPanel.store';
import DropdownAvatar from './DropdownAvatar';
import { observer } from 'mobx-react-lite';

const Header = observer(({ styles }) => {

    const buttons = [
        {
            link: '/clans',
            icon: GiSwordsEmblem,
            name: "Кланы",
        },
        {
            link: '/map',
            icon: IoMap,
            name: "Карта",
        },
        {
            link: '/stats',
            icon: IoStatsChartSharp,
            name: "Статистика",
        }
    ]

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const changeDrawer = () => setIsDrawerOpen(!isDrawerOpen)

    return (
        // TODO: Совместить в один блок, а не в два разных
        <div className={cc([styles, " bg-vertex  md:rounded-b-lg"])}>

            {/* Desctop */}
            <div className="hidden md:flex w-full px-5 items-center justify-between">
                <Link to={"/"}>
                    <HeaderLogo className="w-16" />
                </Link>
                <div className="flex justify-beetwen gap-20 items-center">
                    <div className="flex gap-4">
                        {
                            buttons.map((btn, idx) => {
                                const Icon = btn.icon
                                return (
                                    <Link to={btn.link} key={idx}>
                                        <Button className='bg-ui-kit text-dark rounded-full flex items-center gap-2.5'>
                                            {btn.name}
                                            <Icon className='scale-150' />
                                        </Button>
                                    </Link>
                                )
                            })
                        }
                    </div>

                    {
                        !UserPanelStore.isAuth ?
                            <FaCircleUser onClick={() => UserPanelStore.toggleModal()} className='fill-ui-kit w-12 h-12 cursor-pointer' />
                            :
                            <DropdownAvatar />
                            // <Button onClick={() => UserPanelStore.logout()}  className='bg-ui-kit text-dark normal-case rounded-full flex items-center gap-2.5'>
                            //     Выйти
                            //     <IoMdExit className='scale-150 cursor-pointer' />
                            // </Button>
                    }

                </div>
            </div>

            {/* Mobile */}
            <div className="md:hidden w-full px-5 ">
                <div className="flex items-center justify-between">
                    <Link to={"/"}>
                        <HeaderLogo className="w-16" />
                    </Link>

                    <IconButton variant="text" size="lg" onClick={changeDrawer}>
                        {isDrawerOpen ? (
                            <CgClose className="h-8 w-8 stroke-2" />
                        ) : (
                            <LuMenu className="h-8 w-8 stroke-2" />
                        )}
                    </IconButton>
                </div>

                <div className={cc(["flex flex-col gap-2 border-b-2 border-gray px-4 py-3", {
                    "hidden": !isDrawerOpen
                }])}>

                    {
                        buttons.map((btn, idx) => {
                            const Icon = btn.icon

                            return (
                                <Link to={btn.link} key={idx}>
                                    <Button className='w-full bg-ui-kit text-dark rounded-full flex items-center justify-center  gap-2.5'>
                                        {btn.name}
                                        <Icon className='scale-150' />
                                    </Button>
                                </Link>
                            )
                        })
                    }

                </div>
                <div className={cc(["px-4 py-3", {
                    "hidden": !isDrawerOpen
                }])}>

                    {
                        !UserPanelStore.isAuth ?
                            <FaCircleUser onClick={() => UserPanelStore.toggleModal()} className='fill-ui-kit w-12 h-12 cursor-pointer' />
                            :
                            <Button className='bg-ui-kit text-dark normal-case rounded-full flex items-center gap-2.5'>
                                Выйти
                                <IoMdExit onClick={() => UserPanelStore.logout()} className='scale-150 cursor-pointer' />
                            </Button>
                    }

                </div>
            </div>

            <AuthForm />
        </div>
    )
})

export default Header