import MobxReactForm from "mobx-react-form";
import dvr from "mobx-react-form/lib/validators/DVR";
import validatorjs from "validatorjs";
import UserPanelStore from "./userPanel.store";
import toast from "react-hot-toast";
import { action } from "mobx";

const plugins = {
  dvr: {
    package: validatorjs,
    extend: ({ validator }) => {
      validator.register(
        'strong_password',
        (value) => value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/),
        'Пароль должен содержать 6+ символов, включая цифры и буквы'
      );
    }
  }
};

const fields = [
  {
    name: "username",
    label: "Логин",
    rules: "required|string",
  },
  {
    name: "email",
    label: "example@example.com",
    rules: "required|email|string|between:5,25",
  },
  {
    name: "password",
    label: "Password",
    rules: "required|string|between:5,25",
    type: "password"
  },
  {
    name: "password_confirmation",
    label: "Подтверждение пароля",
    rules: "required|same:password",
    type: "password",
    related: ["password"]
  }
];

const hooks = {
  onSuccess(form) {
    toast.promise(!UserPanelStore.isRegister
      ?
      UserPanelStore.login(form.values())
      :
      UserPanelStore.register(form.values()),
      {
        loading: "Отправка...",
        success: action(() => {
          return `Вы авторизованы!`
        }),
        error: action(() => {
          return "Неверный логин или пароль"
        })
      })
      .then(({ data }) => {
        UserPanelStore.isLoading = false
        UserPanelStore.currentRole = data.role
        UserPanelStore.token = data.remember_token
        UserPanelStore.isAuth = true

        UserPanelStore.user = data

        localStorage.setItem("token", UserPanelStore.token)
        localStorage.setItem("role", UserPanelStore.currentRole)

        window.location.replace("/profile/" + data.id)
      })
      .catch((error) => {
        UserPanelStore.isLoading = false
        console.error(error);
      })
  },
};

export default new MobxReactForm(
  { fields },
  {
    plugins,
    hooks
  }
);
