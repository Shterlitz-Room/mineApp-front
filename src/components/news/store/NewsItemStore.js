import { makeAutoObservable } from "mobx"
import { marked } from "marked";
import dayjs from "dayjs";
import { dayjsRuDefaultDateTimeFormat } from "../../../Utils";

export default class NewsItemStore {

    title = ''
    content = {}
    created_at = ''
    updated_at = ''

    get markup() {
        return { __html: marked(this.content) };
    }

    get updateTime() {
        return dayjs(this.updated_at).format(dayjsRuDefaultDateTimeFormat);
    }

    constructor(item){
        makeAutoObservable(this)
        Object.keys(this).forEach(prop => {
            if (item[prop])
                this[prop] = item[prop]
        })

    }
}