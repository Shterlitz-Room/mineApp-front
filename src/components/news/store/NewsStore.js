import { makeAutoObservable } from "mobx";
import dayjs from "dayjs";
import { dayjsRuDefaultDateTimeFormat } from "../../../Utils";
import NewsItemStore from "./NewsItemStore";

class NewsStore {

    testGeneralNews = {
        title: 'Последняя новость',
        content: ' # Крупное обновление в мире технологий:\nКомпания MineIT представляет новый продукт\n## Введение\nСегодня, **10 октября 2023 года**, компания **MineIT** объявила о выпуске своего нового продукта — **MineOS 2.0**. Это крупное обновление обещает революционизировать подход к управлению данными и автоматизации процессов в горнодобывающей промышленности.\n## Основные особенности MineOS 2.0\n### 1. Улучшенный интерфейс\nНовая версия операционной системы предлагает полностью переработанный пользовательский интерфейс, который стал более интуитивным и удобным для пользователей. Вот как это выглядит:\n # Крупное обновление в мире технологий:\nКомпания MineIT представляет новый продукт\n## Введение\nСегодня, **10 октября 2023 года**, компания **MineIT** объявила о выпуске своего нового продукта — **MineOS 2.0**. Это крупное обновление обещает революционизировать подход к управлению данными и автоматизации процессов в горнодобывающей промышленности.\n## Основные особенности MineOS 2.0\n### 1. Улучшенный интерфейс\nНовая версия операционной системы предлагает полностью переработанный пользовательский интерфейс, который стал более интуитивным и удобным для пользователей. Вот как это выглядит:',
        created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
    }


    testNews = [
        {
            title: 'Первая новость',
            content: '# Крупное обновление в мире технологий:\nКомпания MineIT представляет новый продукт\n## Введение\nСегодня, **10 октября 2023 года**, компания **MineIT** объявила о выпуске своего нового продукта —**MineOS 2.0**. Это крупное обновление обещает революционизировать ',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Вторая новость',
            content: '### Заголовок третьего уровня\nЭто пример кода:\n```python\nprint("Hello, World!")\n``` \n### Заголовок третьего уровня\nЭто пример кода:\n```python\nprint("Hello, World!")\n```',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Третья новость',
            content: '#### Заголовок четвёртого уровня\n> Это цитата',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Четвертая новость',
            content: '## Заголовок второго уровня\nЭто **жирный текст** и это *курсив*.\n- Пункт 1\n- Пункт 2\n[Ссылка на Google](https://google.com)',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Пятая новость',
            content: '### Заголовок третьего уровня\nЭто пример кода:\n```python\nprint("Hello, World!")\n```',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        },
        {
            title: 'Шестая новость',
            content: '#### Заголовок четвёртого уровня\n> Это цитата',
            created_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
            updated_at: dayjs().format(dayjsRuDefaultDateTimeFormat),
        }
    ]


    isLoading = false
    news = []
    generalNews = {}

    pageLimit = 5
    dataLimit = 3

    generalCharLimit = 1000
    baseCharLimit = 250

    fetchNews() {
        return this.testNews.map((item) => {
            this.news.push(new NewsItemStore(item, this.baseCharLimit))
        })
    }

    constructor() {
        makeAutoObservable(this)

        this.generalNews = new NewsItemStore(this.testGeneralNews, this.generalCharLimit)
        this.fetchNews()
    }
}

export default new NewsStore()