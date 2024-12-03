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

const Header = () => {
    return (
        <div className="w-full bg-green-500 flex items-center justify-between">
            <HeaderLogo className="w-16" />
            <Menu>
                <MenuHandler>
                    <Button className='flex gap-4'><SlBookOpen/>Menu<LuMenu/></Button>
                </MenuHandler>
                <MenuList>
                    <MenuItem>Menu Item 1</MenuItem>
                    <MenuItem>Menu Item 2</MenuItem>
                    <MenuItem>Menu Item 3</MenuItem>
                </MenuList>
            </Menu>
        </div>
    )
}

export default Header