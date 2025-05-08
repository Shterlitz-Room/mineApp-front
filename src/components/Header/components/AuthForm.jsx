import { observer } from "mobx-react-lite"
import {
    Button,
    Dialog,
    Card,
    CardBody,
    CardFooter,
    Typography,
    Input,
    Checkbox,
} from "@material-tailwind/react";
import UserPanelStore from "../store/userPanel.store";
import adminForm from "../store/adminForm";
import { action } from "mobx";


const AuthForm = observer(({ }) => {

    return (
        <Dialog
            size="xs"
            open={UserPanelStore.modalIsOpen}
            handler={() => UserPanelStore.toggleModal()}
            className="bg-transparent shadow-none"
        >
            <Card className="mx-auto w-full max-w-[24rem]">
                <div className="">
                    <CardBody className="flex flex-col gap-4">
                        <Typography variant="h4" color="blue-gray">
                            {
                                UserPanelStore.currentFormContent().action
                            }
                        </Typography>

                        <Typography
                            className="mb-3 font-normal"
                            variant="paragraph"
                            color="gray"
                        >
                            {
                                UserPanelStore.currentFormContent().subHeader
                            }
                        </Typography>

                        {/* Login */}
                        {
                            UserPanelStore.isRegister &&
                            <>
                                <Typography className="-mb-2" variant="h6">
                                    Логин
                                </Typography>
                                <Input
                                    {...adminForm.$('username').bind()}
                                    size="lg"
                                    error={!!adminForm.$('username').error}
                                />
                                {adminForm.$('username').error && (
                                    <Typography color="red" variant="small">
                                        {adminForm.$('username').error}
                                    </Typography>
                                )}
                            </>
                        }

                        {/* Email */}
                        <Typography className="-mb-2" variant="h6">
                            Email
                        </Typography>
                        <Input
                            {...adminForm.$('email').bind()}
                            size="lg"
                            error={!!adminForm.$('email').error}
                        />
                        {adminForm.$('email').error && (
                            <Typography color="red" variant="small">
                                {adminForm.$('email').error}
                            </Typography>
                        )}

                        {/* Password */}
                        <Typography className="-mb-2" variant="h6">
                            Password
                        </Typography>
                        <Input
                            {...adminForm.$('password').bind()}
                            size="lg"
                            type="password"
                            error={!!adminForm.$('password').error}
                        />
                        {adminForm.$('password').error && (
                            <Typography color="red" variant="small">
                                {adminForm.$('password').error}
                            </Typography>
                        )}

                         {/* Password Confirma */}
                        {
                            UserPanelStore.isRegister &&
                            <>
                                <Typography className="-mb-2" variant="h6">
                                    Подтвердите пароль
                                </Typography>
                                <Input
                                    {...adminForm.$('password_confirmation').bind()}
                                    size="lg"
                                    error={!!adminForm.$('password_confirmation').error}
                                />
                                {adminForm.$('password_confirmation').error && (
                                    <Typography color="red" variant="small">
                                        {adminForm.$('password_confirmation').error}
                                    </Typography>
                                )}
                            </>
                        }

                    </CardBody>
                    <CardFooter className="pt-0">
                        <Button
                            type="submit"
                            disabled={UserPanelStore.isLoading}
                            className='bg-ui-kit text-black'
                            onClick={action(adminForm.onSubmit)}
                            fullWidth
                        >
                            {
                                UserPanelStore.currentFormContent().action
                            }
                        </Button>
                        <Typography variant="small" className="mt-4 flex justify-center">
                            {
                                UserPanelStore.currentFormContent().question
                            }
                            <Typography
                                as="a"
                                href="#signup"
                                variant="small"
                                color="blue-gray"
                                className="ml-1 font-bold"
                                onClick={() => UserPanelStore.isRegister = !UserPanelStore.isRegister}
                            >
                                {
                                    UserPanelStore.currentFormContent().subAction
                                }
                            </Typography>
                        </Typography>
                    </CardFooter>
                </div>

            </Card>
        </Dialog>
    )

})

export default AuthForm