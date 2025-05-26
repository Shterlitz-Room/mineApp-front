import { makeAutoObservable } from "mobx"

export default class ClansItemStore {

    id = 0
    name = ''
    prefix = ''
    type = 0
    level = 0
    power = 0
    roles = {}
    players = []
    stats = {}
    dungeons = []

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