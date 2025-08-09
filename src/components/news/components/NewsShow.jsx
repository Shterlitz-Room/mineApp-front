import { observer } from "mobx-react-lite";
import NewsStore from "../store/newsStore";
import NewsItem from "./NewsItem";
import { Pagination } from "../../Pagination/components/Pagination";
import Skeleton from "react-loading-skeleton";
import SkeletonCondition from "../../SkeletonCondition/components/SkeletonCondition";
import { Typography } from "@material-tailwind/react";

const NewsShow = observer(() => {

    return (
        <>
            <Typography variant="h3" className="text-center p-5 bg-primary rounded-lg my-4">
                Последняя новость
            </Typography>

            <SkeletonCondition condition={NewsStore.news.length === 0 || NewsStore.isLoading}
                skeleton={<Skeleton height={200} containerClassName={"w-full"} />}>
                {() => (NewsStore.news.length > 0 && (
                    <NewsItem
                        news={NewsStore.news[NewsStore.news.length - 1]}
                    />
                )
                )}

            </SkeletonCondition>

            <Typography variant="h4" className="text-center p-5 bg-primary rounded-lg my-4">
                Архив
            </Typography>

            <SkeletonCondition condition={NewsStore.news.length === 0 || NewsStore.isLoading}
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
        </>
    )
})

export default NewsShow