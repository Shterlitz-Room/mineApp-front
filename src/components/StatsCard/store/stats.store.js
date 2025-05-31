import { makeAutoObservable } from "mobx";

class StatsStore{

    defaultStats = {
        battle_win: {
            name: "Выигранных битв"
        },
        battle_lose: {
            name: "Проигранных битв"
        },
        players_killed: {
            name: "Убито игроков"
        },
    }

    get indications() {
        let indications = {}

        Object.entries(this.defaultStats).forEach(([name, values], idx) => {
            indications[name] = {
                id: idx,
                indicationName: name,
                ...values
            }
        })

        return indications
    }

    constructor(){
        makeAutoObservable(this)
    }
}

export default StatsStore = new StatsStore();