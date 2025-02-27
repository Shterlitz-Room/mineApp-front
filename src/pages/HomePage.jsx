import { observer } from "mobx-react-lite";
import NewsShow from "../components/Header/components/news/components/NewsShow";

const HomePage = observer(() => {


    return (
        <>
            <div className="">
                <div className="">
                    <NewsShow />
                </div>
            </div>
        </>
    )
})

export default HomePage;