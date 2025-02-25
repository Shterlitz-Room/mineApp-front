import { ReactComponent as HeaderLogo } from '../../../assets/icons/HeaderLogo.svg';
import { SlBookOpen } from "react-icons/sl";
import { LuMenu } from "react-icons/lu";
import {
    Menu,
    MenuHandler,
    MenuList,
    MenuItem,
    Button,
  } from "@material-tailwind/react";
import cc from 'classcat';

const Header = ({styles}) => {
    return (
        <div className={cc([styles, "w-full bg-vertex flex items-center justify-between"])}>
            <a href="/">
                <HeaderLogo className="w-16"/>
            </a>
            <div className="flex justify-beetwen gap-20">
                <div className="flex gap-4">
                    <Button className='bg-ui-kit text-dark rounded-full'>Clans</Button>
                    <Button className='bg-ui-kit text-dark rounded-full'>Stats</Button>
                    <Button className='bg-ui-kit text-dark rounded-full'>Map</Button>
                </div>
                <Button className='bg-ui-kit text-dark rounded-full'>Log In</Button>
            </div>
        </div>
    )
}

export default Header