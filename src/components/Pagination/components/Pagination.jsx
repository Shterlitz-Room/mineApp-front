import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import PaginationStore from "../stores/PaginationStore";
import { PaginationUIControl } from "./PaginationUIControl";
import { runInAction } from "mobx";
import Skeleton from "react-loading-skeleton";
import SkeletonCondition from "../../SkeletonCondition/components/SkeletonCondition";

export const Pagination = observer(({ data, RenderComponent, pageLimit, dataLimit }) => {
  const [paginationStore] = useState(() => new PaginationStore({ data, pageLimit, dataLimit }));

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
              <SkeletonCondition condition={!data}
                                       skeleton={<Skeleton height={200} containerClassName={"w-full"}/>}>
                    {() => (
                        <RenderComponent news={data} id={data.id} key={idx} />
                    )}
                </SkeletonCondition>
            )
          }
          )
        }
      </div>

      <PaginationUIControl paginationStore={paginationStore} />
    </div>
  );
});