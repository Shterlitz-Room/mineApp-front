import MobxReactForm from "mobx-react-form";
import dvr from "mobx-react-form/lib/validators/DVR";
import validatorjs from "validatorjs";
import DialogFormStore from "./DialogFormStore";
import toast from "react-hot-toast";
import {action} from "mobx";

const plugins = {
    dvr: {
      package: validatorjs,
      extend: ({ validator }) => {
        // Можно добавить кастомные правила валидации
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
        name: "email",
        label: "example@example.com",
        rules: "required|email|string|between:5,25",
      },
      {
        name: "password",
        label: "Password",
        rules: "required|string|between:5,25",
        type: "password"
      }
];

const hooks = {
    onSuccess(form) {
        toast.promise(DialogFormStore.login(form.values()), {
            loading: "Отправка...",
            success: action(() => {
                return `Вы авторизованы!`
            }),
            error: action(() => {
                return "Неверный логин или пароль"
            })
        })
            .then(({data}) => {
                console.log(data);
                
                DialogFormStore.isLoading = false
                DialogFormStore.currentRole = DialogFormStore.roles.ADMIN
                // DialogFormStore.currentRole = data.role
                DialogFormStore.token = data.token
                DialogFormStore.isAuth = true

                localStorage.setItem("token", data)
                localStorage.setItem("role", DialogFormStore.currentRole)
                window.location.replace("/profile")
            })
            .catch((data) => {
                DialogFormStore.isLoading = false
            })
    },
};

// eslint-disable-next-line import/no-anonymous-default-export
export default new MobxReactForm(
    { fields },
    {
        plugins,
        hooks
    }
);
