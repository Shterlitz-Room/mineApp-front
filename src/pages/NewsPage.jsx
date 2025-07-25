import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";
import NewsStore from "../components/news/store/NewsStore";
import { useEffect } from "react";
import Skeleton from "react-loading-skeleton";
import SkeletonCondition from "../components/SkeletonCondition/components/SkeletonCondition";

function NewsPageSkeleton() {
    return (
        <Skeleton count={6} inline={true} height={55} containerClassName={"grid grid-cols-2 sm:grid-cols-1 gap-4"} />
    )
}

const NewsPage = observer(() => {
    const { newsCode } = useParams()
    const newsItem = NewsStore.getNewsById(parseInt(newsCode));

    useEffect(() => {
        if (!newsItem && !NewsStore.isLoading) {

            NewsStore.fetchNews()
        }
    }, [newsCode, newsItem])

    let htmlContent = newsItem?.markup

    return (
        <div className="flex flex-col">
            <div className="m-4">
                <SkeletonCondition condition={!NewsStore.news || NewsStore.isLoading} skeleton={NewsPageSkeleton()}>
                    {() => (
                        <div className="">
                            <h2 className="text-3xl text-center font-bold underline">
                                {newsItem?.title}
                            </h2>
                            <div className={"text-normal font-normal"} dangerouslySetInnerHTML={htmlContent} />
                        </div>
                    )}
                </SkeletonCondition>
            </div>
        </div>
    )
})

export default NewsPage;