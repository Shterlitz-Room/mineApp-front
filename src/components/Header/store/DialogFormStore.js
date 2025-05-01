import { makeAutoObservable } from "mobx"
import axios from "axios"

class DialogFormStore {

    roles = {
        USER: "user",
        ADMIN: "admin",
    }
    currentRole = this.roles.USER
    modalIsOpen = false
    token = localStorage.getItem("token")
    isLoading = false
    isAuth = !!this.token

    toggleModal() {
        this.modalIsOpen = !this.modalIsOpen
    }

    // openHandler(){
    //     this.isOpen = !this.isOpen
    // }

    login(sendData) {
        this.isLoading = true

        return axios.post(process.env.REACT_APP_LOGIN, sendData)
    }

    logout(){
        this.currentRole = this.roles.USER
        this.token = null
        this.isAuth = false

        localStorage.removeItem("token")
        localStorage.setItem("role", this.currentRole)
        window.location.replace("/")
    }

    checkToken() {
        if (!this.token) return

        axios.get(process.env.REACT_APP_AUTH, {
            headers: {Authorization: `Bearer ${this.token}`}
        }).then((data) => {
            this.isAuth = true
            // console.log(data)
        }).catch((data) => {
            this.isAuth = false
            this.logout()
        })
    }

    get isAdmin() {
        return this.isAuth && this.currentRole === this.roles.ADMIN
    }

    constructor(){
        makeAutoObservable(this)

        const roleFromStorage = localStorage.getItem("role")

        if (roleFromStorage) {
            this.currentRole = roleFromStorage
        } else {
            localStorage.setItem("role", this.currentRole)
        }
    }
}

export default new DialogFormStore();