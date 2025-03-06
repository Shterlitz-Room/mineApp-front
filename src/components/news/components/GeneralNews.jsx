import { observer } from "mobx-react-lite";
import NewsStore from "../store/NewsStore";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const GeneralNews = observer(({ news }) => {

    let htmlContent = NewsStore.markup(news.content)
    htmlContent.__html = htmlContent.__html.slice(0, 1000) + '...'

    return (
        <>
            <div className="bg-primary rounded-lg p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">{news.title}</h2>
                    <p className="text-md font-bold">{news.created_at}</p>
                </div>
                <div className="flex justify-between pt-3 gap-3">
                    <div className="">
                        <div className={"text-normal font-normal mb-3"} dangerouslySetInnerHTML={htmlContent} />
                        <Link to={`/news/${news.id}`}>
                            <Button className='bg-ui-kit text-dark rounded-full'>
                                More
                            </Button>
                        </Link>
                    </div>
                    <img
                        className="h-56 w-1/3 rounded-lg object-cover object-center shadow-xl shadow-blue-gray-900/50"
                        src="https://images.unsplash.com/photo-1682407186023-12c70a4a35e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2832&q=80"
                        alt="nature image"
                    />
                </div>
            </div>
        </>
    )
})

export default GeneralNews