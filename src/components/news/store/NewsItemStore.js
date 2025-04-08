import { makeAutoObservable } from "mobx"
import { marked } from "marked";
import dayjs from "dayjs";
import { dayjsRuDefaultDateTimeFormat } from "../../../Utils";

export default class NewsItemStore {

    id = 0
    title = ''
    content = {}
    created_at = ''
    updated_at = ''

    charLimit = 0

    get markup() {
        return { __html: marked(this.content) };
    }

    get updateTime() {
        return dayjs(this.updated_at).format(dayjsRuDefaultDateTimeFormat);
    }

    get sliceContent() {
        let htmlContent = this.markup.__html
        let slice = htmlContent.slice(0, this.charLimit)
        return htmlContent.length >= this.charLimit ? slice + '...' : slice
    }

    constructor(item, charLimit) {
        makeAutoObservable(this)

        Object.keys(this).forEach(prop => {
            if (item[prop])
                this[prop] = item[prop]
        })

        this.charLimit = charLimit
    }
}