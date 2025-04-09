import { observer } from "mobx-react-lite";
import NewsStore from "../store/NewsStore";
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
            <div className="py-5 px-10">
                <h2 className="text-3xl font-bold underline text-red-700 text-center p-5">
                    Последняя новость
                </h2>

                <SkeletonCondition condition={!NewsStore.generalNews || NewsStore.isLoading}
                                       skeleton={<Skeleton height={200} containerClassName={"w-full"}/>}>
                    {() => (
                        <NewsItem news={NewsStore.generalNews} id={NewsStore.generalNews.id} styles={generalStyles} />
                    )}
                </SkeletonCondition>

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