import { makeAutoObservable } from "mobx";

export default class PlayersItemStore {
    id = 0
    uuid = ''
    clan_id = 0
    clan_role = 0
    rank_id = 0
    name = ''
    power = 0

    stats = {}

    created_at = ''
    updated_at = ''

    constructor(item) {
        makeAutoObservable(this)

        Object.keys(this).forEach(prop => {
            if (item[prop])
                this[prop] = item[prop]
        })
    }
}
