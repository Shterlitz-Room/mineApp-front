import { observer } from "mobx-react-lite";
import NewsStore from "../store/NewsStore";
import NewsItem from "./NewsItem";
import GeneralNews from "./GeneralNews";


const NewsShow = observer(() => {


    return (
        <>
            <div className="py-5 px-10">
                <h2 className="text-3xl font-bold underline text-red-700 text-center p-5">
                    Последняя новость
                </h2>
                <GeneralNews news={NewsStore.generalNews} />
                <h2 className="text-3xl font-bold underline text-red-700 text-center p-5">
                    Архив
                </h2>
                <div className="flex flex-col gap-4">
                    {
                        NewsStore.testNews.map((item, idx) => {

                            return (
                                <div key={idx} className="">
                                    <NewsItem news={item} id={idx} />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
})

export default NewsShow