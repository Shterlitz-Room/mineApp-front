import { makeAutoObservable } from "mobx";

export default class PaginationStore {
    data = [];
    pageLimit = 0;
    dataLimit = 0;

    pages = 0;
    currentPage = 1;

    
    setCurrentPage(newCurrentPage) {
        this.currentPage = newCurrentPage;
    }

    updatePages() {
        this.pages = Math.ceil(this.data.length / this.dataLimit);
      }
    
    goToNextPage() {
        this.setCurrentPage(Math.min(this.currentPage + 1, this.pages));
    }

    goToPreviousPage() {
        this.setCurrentPage(Math.max(this.currentPage - 1, 1));
    }
    
    changePage(event) {
        const pageNumber = Number(event.target.textContent);
        this.setCurrentPage(pageNumber);
    }
    
    getPaginatedData() {
        const startIndex = (this.currentPage - 1) * this.dataLimit;
        const endIndex = startIndex + this.dataLimit;
        return this.data.slice(startIndex, endIndex);
    }
    
    getPaginationGroup() {
        let start = Math.floor((this.currentPage - 1) / this.pageLimit) * this.pageLimit;
        return new Array(Math.min(this.pageLimit, this.pages - start))
        .fill()
        .map((_, idx) => start + idx + 1);
    }

    constructor(item) {
        makeAutoObservable(this);

        Object.keys(this).forEach((prop) => {
            if (item[prop] !== undefined) 
                this[prop] = item[prop];
        });

        this.updatePages();
    }
}