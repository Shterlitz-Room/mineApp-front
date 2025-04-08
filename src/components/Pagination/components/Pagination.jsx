import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import PaginationStore from "../stores/PaginationStore";
import { PaginationUIControl } from "./PaginationUIControl";
import { runInAction } from "mobx";

export const Pagination = observer(({ data, RenderComponent, pageLimit, dataLimit }) => {
  // Сохраняем экземпляр PaginationStore в состоянии
  const [paginationStore] = useState(() => new PaginationStore({ data, pageLimit, dataLimit }));

  // Обновляем данные в хранилище, если они изменились
  useEffect(() => {
    runInAction(() => {
      paginationStore.data = data;
      paginationStore.updatePages()
    })
  }, [data, dataLimit, paginationStore]);

  return (
    <div>

      <PaginationUIControl paginationStore={paginationStore} />

      <div className="flex flex-col gap-4 mb-4">
        {
          paginationStore.getPaginatedData().map((data, idx) => {
            return (
              <RenderComponent news={data} id={data.id} key={idx} />
            )
          }
          )
        }
      </div>

      <PaginationUIControl paginationStore={paginationStore} />
    </div>
  );
});