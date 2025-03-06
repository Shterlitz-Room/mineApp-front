import { makeAutoObservable } from "mobx";



class PaginationStore{

    data = []
    pageLimit = 0;
    dataLimit = 0;


    goToNextPage(){
        setCurrentPage((currentPage) => currentPage+ 1);
    }

    goToPreviousPage(){

    }

    changePage(){

    }

    getPaginatedData(){

    }

    getPaginationGroup(){

    }

    constructor(){
        makeAutoObservable(this)
    }
}


export default PaginationStore = new PaginationStore();