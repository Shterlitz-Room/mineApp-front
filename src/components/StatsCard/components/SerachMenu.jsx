import { observer } from "mobx-react-lite";
import {
    Menu,
    MenuHandler,
    Button,
    MenuList,
    MenuItem,
    Input,
} from "@material-tailwind/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import StatsCardStore from "../store/statsCard.store";
import { action } from "mobx";

const SearchMenu = observer(({ list }) => {
    const handleSearch = (e) => {
        StatsCardStore.setSearchValue(e.target.value);
    };

    // console.log(StatsCardStore.currentListItem.id, StatsCardStore.currentListId);
    

    return list?.length > 0 && (
        <Menu
            dismiss={{
                itemPress: false,
            }}
            placement="right-start"
        >
            <MenuHandler>
                <Button variant="outlined">
                    {StatsCardStore.currentListItem.name}
                </Button>
            </MenuHandler>
            <MenuList>
                <Input
                    label="Search"
                    containerProps={{
                        className: "mb-4",
                    }}
                    icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                    onChange={handleSearch}
                />
                {
                    StatsCardStore.currentFilterList(list).length > 0 ?
                        StatsCardStore.currentFilterList(list).map((item, idx) => {

                            return (
                                <MenuItem key={idx}
                                    onClick={action(() => {
                                        StatsCardStore.currentListId = item.id
                                        // console.log(StatsCardStore.currentListItem.id, StatsCardStore.currentListId);
    
                                    })}
                                >
                                    {item.name}
                                </MenuItem>
                            )
                        })
                        :
                        <MenuItem>
                            Ничего не найдено...
                        </MenuItem>
                }
            </MenuList>
        </Menu>
    );
})

export default SearchMenu