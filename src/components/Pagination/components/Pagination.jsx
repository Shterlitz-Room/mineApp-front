import React, { useState } from "react";
import { IconButton, Typography } from "@material-tailwind/react";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

export function Pagination({ data, RenderComponent, pageLimit, dataLimit }) {
  const [pages] = useState(Math.ceil(data.length / dataLimit));
  const [currentPage, setCurrentPage] = useState(1);

  const goToNextPage = () => {
    setCurrentPage((currentPage) => Math.min(currentPage + 1, pages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((currentPage) => Math.max(currentPage - 1, 1));
  };

  const changePage = (event) => {
    const pageNumber = Number(event.target.textContent);
    setCurrentPage(pageNumber);
  };

  const getPaginatedData = () => {
    const startIndex = (currentPage - 1) * dataLimit;
    const endIndex = startIndex + dataLimit;
    console.log(data.slice(startIndex, endIndex));
    
    return data.slice(startIndex, endIndex);
  };

  const getPaginationGroup = () => {
    let start = Math.floor((currentPage - 1) / pageLimit) * pageLimit;
    return new Array(pageLimit).fill().map((_, idx) => start + idx + 1);
  };

  return (
    <div>
      

      {/* Пагинация */}
      <div className="flex items-center gap-8">
        <IconButton
          size="sm"
          variant="outlined"
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
        >
          <ArrowLeftIcon strokeWidth={2} className="h-4 w-4" />
        </IconButton>

        {pages > 1 &&
          getPaginationGroup().map((item, index) => (
            <IconButton
              key={index}
              onClick={changePage}
              variant={currentPage === item ? "filled" : "outlined"}
              color="gray"
              size="sm"
            >
              {item}
            </IconButton>
          ))}

        <IconButton
          size="sm"
          variant="outlined"
          onClick={goToNextPage}
          disabled={currentPage === pages}
        >
          <ArrowRightIcon strokeWidth={2} className="h-4 w-4" />
        </IconButton>

      </div>
      
      {/* Отображение данных */}
      {
      getPaginatedData().map((news, idx) => {
        
        return(
          <RenderComponent news={news} id={idx} key={idx}/>
        )
      })
      }
    </div>
  );
}