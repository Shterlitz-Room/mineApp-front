import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { IconButton } from "@material-tailwind/react";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import PaginationStore from "../stores/PaginationStore";
import { PaginationUIControl } from "./PaginationUIControl";

export const Pagination = observer(({ data, RenderComponent, pageLimit, dataLimit }) => {
  // Сохраняем экземпляр PaginationStore в состоянии
  const [paginationStore] = useState(() => new PaginationStore({ data, pageLimit, dataLimit }));

  // Обновляем данные в хранилище, если они изменились
  useEffect(() => {
    paginationStore.data = data;
    paginationStore.pages = Math.ceil(data.length / dataLimit);
  }, [data, dataLimit, paginationStore]);

  return (
    <div>
    
      <PaginationUIControl paginationStore={paginationStore}/>

      <div className="flex flex-col gap-4 mb-4">
        {
          paginationStore.getPaginatedData().map((news, idx) => {
            return(
              <RenderComponent news={news} id={idx} key={idx} />
            )
          }
          )
        }
      </div>

      <PaginationUIControl paginationStore={paginationStore}/>
    </div>
  );
});