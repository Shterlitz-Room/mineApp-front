import { makeAutoObservable, runInAction } from "mobx";
import dayjs from "dayjs";
import { dayjsRuDefaultDateTimeFormat } from "../../../Utils";
import NewsItemStore from "./NewsItemStore";
import axios from "axios";

class NewsStore {

    news = []
    isLoading = false

    pageLimit = 5
    dataLimit = 3

    generalCharLimit = 1000
    baseCharLimit = 250

    fetchNews() {
        this.isLoading = true
        this.news = []
        axios.get(import.meta.env.VITE_NEWS)
            .then(({ data }) => {
                runInAction(() => {
                    data.map((item) => {
                        if (item.id !== data.length)
                            this.news.push(new NewsItemStore(item, this.baseCharLimit))
                        else
                            this.news.push(new NewsItemStore(item, this.generalCharLimit))

                    })
                    this.isLoading = false
                })

            })
            .catch(({ data }) => {
                runInAction(() => { this.isLoading = false })
            })

    }

    getNewsById(id) {
        const cachedNews = this.news.find((item) => item.id === id);
        return cachedNews || null;
    };

    constructor() {
        makeAutoObservable(this)

        this.fetchNews()
    }
}

export default new NewsStore()