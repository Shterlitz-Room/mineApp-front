import { observer } from "mobx-react-lite";
import NewsStore from "../store/NewsStore";
import { Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const GeneralNews = observer(({ news }) => {

    let htmlContent = NewsStore.markup(news.content)
    console.log(news);

    return (
        <>
            <div className="bg-primary rounded-lg">
                <div className="p-5">
                    <div className="flex items-center justify-between">
                        <h2>{news.title}</h2>
                        <p>{news.created_at}</p>
                    </div>
                    <div className="flex justify-between pt-3">
                        <div className="relative">
                            <div className={"text-normal font-normal"} dangerouslySetInnerHTML={htmlContent} />
                            <Link to={`/news/${news.id}`}>
                                <div className="absolute bottom-0 ">
                                    <Button className='bg-ui-kit text-dark rounded-full'>
                                        More
                                    </Button>
                                </div>
                            </Link>
                        </div>
                        <img
                            className="h-56 w-1/2 rounded-lg object-cover object-center shadow-xl shadow-blue-gray-900/50"
                            src="https://images.unsplash.com/photo-1682407186023-12c70a4a35e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2832&q=80"
                            alt="nature image"
                        />
                    </div>
                </div>
            </div>
        </>
    )
})

export default GeneralNews