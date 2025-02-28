import { makeAutoObservable } from "mobx"


class NewsItemStore {


    constructor(){
        makeAutoObservable(this)
    }
}

export default new NewsItemStore()