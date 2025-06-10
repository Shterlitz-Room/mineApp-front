import { action, makeAutoObservable } from "mobx";
import ClansStore from "../../Clans/store/clans.store";
import StatsStore from "./stats.store";

class StatsCardStore {

    currentListId = null;
    searchValue = ""
    list = []
    filteredData = []
    maxTopPlaces = 10

    //TODO: вынести Seacrh в отдельный класс
    setSearchValue(value) {
        this.searchValue = value;
        this.filterSearchList();
    }

    filterSearchList() {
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
    //---

    sortedListByPower(list){
        return list.slice().sort((a, b) => b.power - a.power);
    }

    setList(data) {
        this.list = data;
        this.currentListId = data[0]?.id ?? null;
    }

    get currentListItem() {
        let currentItem = this.list.find((item) => item.id === this.currentListId)
        let indicationStats = []

        if (currentItem)
            Object.entries(currentItem.stats).map(([key, value]) => {
                let indication = {
                    ...StatsStore.indications[key],
                    value: value,
                }
                indicationStats.push(indication)
            })

        currentItem = {
            ...currentItem,
            indicationStats
        }
        return currentItem
    }


    constructor() {
        makeAutoObservable(this)
    }
}

export default StatsCardStore = new StatsCardStore()