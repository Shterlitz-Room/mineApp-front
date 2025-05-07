import { makeAutoObservable } from "mobx"
import axios from "axios"

class DialogFormStore {

    roles = {
        USER: "user",
        ADMIN: "admin",
    }
    currentRole = this.roles.USER
    modalIsOpen = false
    isRegister = false
    token = localStorage.getItem("token")
    isLoading = false
    isAuth = !!this.token
    formContent = [
        {
            action: "Войти",
            subHeader: "Введите свою почту и пароль",
            question: "Нет аккаунта?",
            subAction: "Зарегестрироваться"
        },
        {
            action: "Зарегестрироваться",
            subHeader: "Введите логин, почту и пароль",
            question: "Уже есть аккаунт?",
            subAction: "Войти"
        }
    ]

    currentFormContent() {

        return !this.isRegister ? this.formContent[0] : this.formContent[1];
    }

    toggleModal() {
        this.modalIsOpen = !this.modalIsOpen
    }

    login(sendData) {
        this.isLoading = true

        return axios.post(process.env.REACT_APP_LOGIN, sendData)
    }

    register(sendData) {
        this.isLoading = true

        return axios.post(process.env.REACT_APP_REGISTER, sendData)
    }

    logout() {
        this.isLoading = true
        const localToken = this.token
        this.currentRole = this.roles.USER
        this.token = null
        this.isAuth = false

        localStorage.removeItem("token")
        localStorage.setItem("role", this.currentRole)
        if (localToken) {
            axios.post(
                process.env.REACT_APP_LOGOUT,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localToken}`
                    }
                }
            ).then(({ data }) => {
                this.isLoading = false
                console.log(data);
            })
                .catch((error) => {
                    console.error(error);
                });
        }
        window.location.replace("/");
    }

    get isAdmin() {
        return this.isAuth && this.currentRole === this.roles.ADMIN
    }

    constructor() {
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