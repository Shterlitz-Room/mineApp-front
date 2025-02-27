import { makeAutoObservable } from "mobx";
import { marked } from "marked";
import dayjs from "dayjs";
import { dayjsRuDefaultDateTimeFormat } from "../../../../../Utils";



class NewsStore {

    generalNews = {
        title: 'Первая новость', 
        content: '## Заголовок второго уровня\nЭто **жирный текст** и это *курсив*.\n- Пункт 1\n- Пункт 2\n[Ссылка на Google](https://google.com)',
        created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
    }  
    

    testNews = [
        {
            title: 'Первая новость', 
            content: '## Заголовок второго уровня\nЭто **жирный текст** и это *курсив*.\n- Пункт 1\n- Пункт 2\n[Ссылка на Google](https://google.com)',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Вторая новость', 
            content: '### Заголовок третьего уровня\nЭто пример кода:\n```python\nprint("Hello, World!")\n```',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Третья новость', 
            content: '#### Заголовок четвёртого уровня\n> Это цитата.\n![Изображение](https://via.placeholder.com/150)',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        }
    ]


    markup(content) {
        return { __html: marked(content) };
    }

    get updateTime() {
        return dayjs(this.updated_at).format(dayjsRuDefaultDateTimeFormat);
    }

    constructor(){
        makeAutoObservable(this)
    }
}

export default new NewsStore()