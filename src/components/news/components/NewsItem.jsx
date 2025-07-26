import { observer } from "mobx-react-lite";
import { Button, Typography } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const NewsItem = observer(({ news }) => {

    let htmlContent = news.markup
    htmlContent.__html = news.sliceContent

    return (
        <>
            <div className="bg-primary rounded-lg">
                <div className="p-5">
                    <div className="flex-col flex lg:flex-row items-center justify-between">
                        <Typography variant="h4">{news.title}</Typography>
                        <Typography variant="h6">{news.updateTime}</Typography>                        
                    </div>
                    <div className="relative flex-col flex lg:flex-row items-center lg:items-start justify-between pt-3 gap-10">
                        <div className="text-center lg:text-left order-2 lg:order-none">
                            <div className="text-justify" dangerouslySetInnerHTML={htmlContent} />
                            <Link to={`/news/${news.id}`}>
                                <div className="lg:absolute bottom-0">
                                    <Button className='bg-ui-kit text-dark rounded-full mt-4'>
                                        More
                                    </Button>
                                </div>
                            </Link>
                        </div>
                        <img
                            className="max-h-64 rounded-lg object-cover object-center shadow-xl shadow-blue-gray-900/50 order-1 lg:order-none"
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