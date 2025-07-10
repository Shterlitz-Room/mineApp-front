import { makeAutoObservable, runInAction } from "mobx"
import PlayersItemStore from "./PlayersItem.store"
import axios from "axios"

class PlayersStore {
    players = []
    isLoading = false

    fetchPlayers() {
        this.isLoading = true
        axios.get(import.meta.env.VITE_PLAYER)
            .then(({ data }) => {
                runInAction(() => {
                    this.players = data.map(item => new PlayersItemStore(item));
                    this.isLoading = false;
                });
            })
            .catch(({ data }) => {
                runInAction(() => { this.isLoading = true })
            })

        console.log(this.players);
        
    }

    getPlayerById(id) {
        const cachedPlayers = this.players.find((item) => item.id === id);
        return cachedPlayers || null;
    };

    constructor() {
        makeAutoObservable(this)

        this.fetchPlayers()
    }
}

export default new PlayersStore()