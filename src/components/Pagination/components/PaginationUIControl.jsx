import { observer } from "mobx-react-lite";
import { IconButton } from "@material-tailwind/react";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

export const PaginationUIControl = observer(({ paginationStore }) => {


    return (
        <div className="flex items-center gap-8 mb-4">
            <IconButton
                size="sm"
                variant="outlined"
                onClick={() => paginationStore.goToPreviousPage()}
                disabled={paginationStore.currentPage === 1}
            >
                <ArrowLeftIcon strokeWidth={2} className="h-4 w-4" />
            </IconButton>

            {
                paginationStore.pages > 1 &&
                paginationStore.getPaginationGroup().map((item, idx) => (
                    <IconButton
                        key={idx}
                        onClick={(event) => paginationStore.changePage(event)}
                        variant={paginationStore.currentPage === item ? "filled" : "outlined"}
                        color="gray"
                        size="sm"
                    >
                        {item}
                    </IconButton>
                ))
            }

            <IconButton
                size="sm"
                variant="outlined"
                onClick={() => paginationStore.goToNextPage()}
                disabled={paginationStore.currentPage === paginationStore.pages}
            >
                <ArrowRightIcon strokeWidth={2} className="h-4 w-4" />
            </IconButton>
        </div>
    )
})