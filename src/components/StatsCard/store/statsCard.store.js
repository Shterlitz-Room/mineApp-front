import { action, makeAutoObservable } from "mobx";
import ClansStore from "../../Clans/store/clans.store";

class StatsCardStore {

    currentListId = null;
    searchValue = ""
    list = []
    filteredData = []

    setSearchValue(value) {
        this.searchValue = value;
        this.filterData();
    }

    filterData() {
        if (!this.searchValue.trim()) {
            this.filteredData = this.currentListItem;
            return;
        }

        this.filteredData = ClansStore.clans.filter((item) =>
            item.name.toLowerCase().includes(this.searchValue.toLowerCase())
        );

    }

    currentFilterList(list) {
        return this.filteredData.length > 0 || this.searchValue.length > 0 ? this.filteredData : list
    }

    setList(data) {
        this.list = data;
        this.currentListId = data[0]?.id ?? null;
    }

    get currentListItem() {
        return this.list.find((item) => item.id === this.currentListId)
    }


    constructor() {
        makeAutoObservable(this)
    }
}

export default StatsCardStore = new StatsCardStore()