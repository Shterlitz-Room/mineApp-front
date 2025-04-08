import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";
import NewsStore from "../components/news/store/NewsStore";

const NewsPage = observer(() => {
    const { newsCode } = useParams()
    const currentNews = NewsStore.news.find((item) => item.id == newsCode)
    
    let htmlContent = currentNews.markup

    return (
        <>
            <div className="flex flex-col">
                <div className="m-4">
                    <h2 className="text-3xl text-center font-bold underline">
                        {currentNews.title}
                    </h2>
                    <div className={"text-normal font-normal"} dangerouslySetInnerHTML={htmlContent} />
                </div>
            </div>

        </>
    )
})

export default NewsPage;