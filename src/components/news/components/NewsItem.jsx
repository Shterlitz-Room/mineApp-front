import { observer } from "mobx-react-lite";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";
import cc from "classcat";

const NewsItem = observer(({ news, styles }) => {

    let htmlContent = news.markup
    htmlContent.__html = news.sliceContent

    return (
        <>
            <div className="bg-primary rounded-lg">
                <div className="p-5">
                    <div className="flex items-center justify-between">
                        <h2 className={cc([styles?.title])}>{news.title}</h2>
                        <p className={cc([styles?.datetime])}>{news.created_at}</p>
                    </div>
                    <div className="flex justify-between pt-3">
                        <div className="relative">
                            <div className={"text-normal font-normal"} dangerouslySetInnerHTML={htmlContent} />
                            <Link to={`/news/${news.id}`}>
                                <div className={cc({ "absolute bottom-0 ": !styles })}>
                                    <Button className='bg-ui-kit text-dark rounded-full mt-4'>
                                        More
                                    </Button>
                                </div>
                            </Link>
                        </div>
                        <img
                            className="h-56 w-1/3 rounded-lg object-cover object-center shadow-xl shadow-blue-gray-900/50"
                            src="https://images.unsplash.com/photo-1682407186023-12c70a4a35e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2832&q=80"
                            alt="nature image"
                        />
                    </div>
                </div>
            </div>
        </>
    )
})

export default NewsItem