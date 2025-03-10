import { observer } from "mobx-react-lite";
import NewsStore from "../store/NewsStore";
import NewsItem from "./NewsItem";
import GeneralNews from "./GeneralNews";
import { Pagination } from "../../Pagination/components/Pagination";
import NewsItemStore from "../store/NewsItemStore";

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

                <Pagination
                    data={NewsStore.news}
                    RenderComponent={NewsItem}
                    pageLimit={NewsStore.pageLimit}
                    dataLimit={NewsStore.dataLimit}
                />
            </div>
        </>
    )
})

export default NewsShow