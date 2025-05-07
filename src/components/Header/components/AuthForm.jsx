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
import DialogFormStore from "../store/DialogFormStore";
import adminForm from "../store/adminForm";
import { action } from "mobx";


const AuthForm = observer(({ }) => {

    return (
        <Dialog
            size="xs"
            open={DialogFormStore.modalIsOpen}
            handler={() => DialogFormStore.toggleModal()}
            className="bg-transparent shadow-none"
        >
            <Card className="mx-auto w-full max-w-[24rem]">
                <div className="">
                    <CardBody className="flex flex-col gap-4">
                        <Typography variant="h4" color="blue-gray">
                            {
                                DialogFormStore.currentFormContent().action
                            }
                        </Typography>

                        <Typography
                            className="mb-3 font-normal"
                            variant="paragraph"
                            color="gray"
                        >
                            {
                                DialogFormStore.currentFormContent().subHeader
                            }
                        </Typography>

                        {/* Login */}
                        {
                            DialogFormStore.isRegister &&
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
                            DialogFormStore.isRegister &&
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
                            disabled={DialogFormStore.isLoading}
                            className='bg-ui-kit text-black'
                            onClick={action(adminForm.onSubmit)}
                            fullWidth
                        >
                            {
                                DialogFormStore.currentFormContent().action
                            }
                        </Button>
                        <Typography variant="small" className="mt-4 flex justify-center">
                            {
                                DialogFormStore.currentFormContent().question
                            }
                            <Typography
                                as="a"
                                href="#signup"
                                variant="small"
                                color="blue-gray"
                                className="ml-1 font-bold"
                                onClick={() => DialogFormStore.isRegister = !DialogFormStore.isRegister}
                            >
                                {
                                    DialogFormStore.currentFormContent().subAction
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