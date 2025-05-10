import { makeAutoObservable } from "mobx"
import PlayersStore from "../../Players/store/players.store"
import ClansStore from "../../Clans/store/clans.store"

export default class ProfileLocalStore {

    currentPlayer = {}
    currentClan = {}

    get playerInfo() {
        let clan_role = Object.keys(this.currentClan.roles)[this.currentPlayer.clan_role]
        let playerInfo = [
            {
                title: "Статус",
                value: "Online",
            },
            {
                title: "Сила",
                value: "100",
            },
            {
                title: "Клан",
                value: this.currentClan.name,
            },
            {
                title: "Роль в клане",
                value: clan_role,
            }
        ]

        return playerInfo;
    }

    get playerStats() {
        let stat = this.currentPlayer.stats

        let playerStats = [
            {
                title: "Убийств игроков",
                value: stat.players_killed,
            },
            {
                title: "Убито мобов",
                value: stat.mobs_killed,
            },
            {
                title: "Убито элитных мобов",
                value: stat.mobs_elit_killed,
            },
            {
                title: "Время в игре",
                value: stat.game_time,
            }
        ]

        return playerStats;
    }

    constructor(playerId) {
        makeAutoObservable(this)

        this.currentPlayer = PlayersStore.getPlayerById(playerId)

        if (this.currentPlayer.clan_id)
            this.currentClan = ClansStore.getClansById(this.currentPlayer.clan_id)

    }
}
