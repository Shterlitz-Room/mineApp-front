import { observer } from "mobx-react-lite";
import { Suspense } from "react";

/**
 * Отображает fallback-контент во время загрузки дочерних элементов
 */
const SuspenseWrapper = observer(({ children }) => {
    return (
        <Suspense fallback={<div className={"absolute"}></div>}>
            {children}
        </Suspense>
    )
})

export default SuspenseWrapper