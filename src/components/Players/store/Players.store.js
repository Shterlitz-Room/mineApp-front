import { makeAutoObservable } from "mobx"

class Players{

    constructor(){
        makeAutoObservable(this)
    }
}

export default new Players()