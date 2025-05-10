import { makeAutoObservable, runInAction } from "mobx"
import ClansItemStore from "./clansItem.store"
import axios from "axios"

class ClansStore {
    clans = []
    isLoading = false

    fetchClans() {
        this.isLoading = true
        axios.get(process.env.REACT_APP_CLANS)
            .then(({ data }) => {
                runInAction(() => {
                    data.map((item) => {
                        this.clans.push(new ClansItemStore(item))
                    })
                    this.isLoading = false
                })

            })
            .catch(({ data }) => {
                runInAction(() => { this.isLoading = true })
            })

    }

    getClansById(id) {
        const cachedClans = this.clans.find((item) => item.id === id);
        return cachedClans || null;
    };

    constructor() {
        makeAutoObservable(this)

        this.fetchClans()
    }
}

export default new ClansStore();