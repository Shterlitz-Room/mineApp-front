import { makeAutoObservable } from "mobx";

export default class PlayersItem{

    constructor(){
        makeAutoObservable(this)
    }
}
