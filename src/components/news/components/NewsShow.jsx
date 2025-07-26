import { observer } from "mobx-react-lite";
import NewsStore from "../store/newsStore";
import NewsItem from "./NewsItem";
import { Pagination } from "../../Pagination/components/Pagination";
import Skeleton from "react-loading-skeleton";
import SkeletonCondition from "../../SkeletonCondition/components/SkeletonCondition";

const NewsShow = observer(() => {

    const generalStyles = {
        title: "text-2xl font-bold",
        datetime: "text-md font-bold",
    }

    return (
        <>
            {/* <div className="py-5 px-10"> */}
            <h2 className="text-2xl font-bold text-center p-5 bg-primary rounded-lg my-4">
                Последняя новость
            </h2>

            <SkeletonCondition condition={!NewsStore.news || NewsStore.isLoading}
                skeleton={<Skeleton height={200} containerClassName={"w-full"} />}>
                {() => (NewsStore.news.length > 0 && (
                    <NewsItem
                        news={NewsStore.news[NewsStore.news.length - 1]}
                        styles={generalStyles}
                    />
                )
                )}

            </SkeletonCondition>

            <h2 className="text-2xl font-bold text-center p-5 bg-primary rounded-lg my-4">
                Архив
            </h2>

            <SkeletonCondition condition={!NewsStore.news || NewsStore.isLoading}
                skeleton={<Skeleton count={NewsStore.dataLimit} height={100} containerClassName={"w-full flex flex-col gap-1 mb-1"} />}>
                {() => (
                    <Pagination
                        data={NewsStore.news.slice(0, NewsStore.news.length - 1).reverse()}
                        RenderComponent={NewsItem}
                        pageLimit={NewsStore.pageLimit}
                        dataLimit={NewsStore.dataLimit}
                    />
                )}
            </SkeletonCondition>


            {/* </div> */}
        </>
    )
})

export default NewsShow