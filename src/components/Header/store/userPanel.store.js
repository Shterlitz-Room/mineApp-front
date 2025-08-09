import { makeAutoObservable, runInAction } from "mobx"
import axios from "axios"
import dayjs from "dayjs";
import { dayjsDefaultDateFormat } from "../../../Utils";

class UserPanelStore {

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

    user = null

    currentFormContent() {

        return !this.isRegister ? this.formContent[0] : this.formContent[1];
    }

    toggleModal() {
        this.modalIsOpen = !this.modalIsOpen
    }

    login(sendData) {
        this.isLoading = true

        return axios.post(import.meta.env.VITE_LOGIN, sendData)
    }

    register(sendData) {
        this.isLoading = true

        return axios.post(import.meta.env.VITE_REGISTER, sendData)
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
                import.meta.env.VITE_LOGOUT,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localToken}`
                    }
                }
            ).then(({ data }) => {
                this.isLoading = false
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

    isCurrentUser(userId) {
        return this.user?.id === userId;
    }

    initializeAuth() {

        if (this.token) {
            this.isLoading = true
            axios.post(
                import.meta.env.VITE_LOGIN,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${this.token}`
                    }
                }
            ).then(({ data }) => {
                this.isLoading = false
                this.user = data
                this.formatUserData()
            }).catch((error) => {
                console.error(error);
            });

        }
    }

    uploadAvatar(userId, file) {
        const formData = new FormData();
        formData.append("avatar", file);

        this.isLoading = true;

        axios.post(
            import.meta.env.VITE_AVATAR + `${userId}`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${this.token}`,
                }
            }
        ).then(({ data }) => {
            runInAction(() => {
                this.user.image_base64 = data.base_64; // обновляем аватар в observable
                this.isLoading = false;
            });

            console.log('Аватар успешно обновлен!');

        }).catch((error) => {
            this.isLoading = false;
            console.error(error);
        });
    }


    formatUserData() {
        this.user.created_at = dayjs(this.user.created_at).format(dayjsDefaultDateFormat)
    }

    constructor() {
        makeAutoObservable(this)

        const roleFromStorage = localStorage.getItem("role")

        if (roleFromStorage) {
            this.currentRole = roleFromStorage
        } else {
            localStorage.setItem("role", this.currentRole)
        }

        if (!this.user)
            this.initializeAuth();
    }
}

export default new UserPanelStore();