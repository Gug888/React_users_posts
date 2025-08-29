import React, { useContext } from "react";
import { MyContext } from "../../MyContext";
import { useForm } from "react-hook-form";
import { User } from "../../type/type";
import { MyForm } from "../../style";

export const Register: React.FC = React.memo((): JSX.Element => {
    const { users, createUser } = useContext(MyContext)
    const { register, handleSubmit, reset, formState: { errors } } = useForm<User>()
    const save = (data: User): void => {
        createUser(data)
        reset()
    }
    return (<div>
        <MyForm onSubmit={handleSubmit(save)}>
            <input type="text" placeholder="enter name..." {...register('name', {
                required: 'enter user name',
                pattern: {
                    value: /^[A-zZ-a]+$/,
                    message: 'enter text'
                }
            })} />
            {errors.name && <small style={{ color: 'red' }}>{errors.name?.message}</small>}
            <input type="text" placeholder="enter surname..." {...register('surname', {
                required: 'enter user surname',
                pattern: {
                    value: /^[A-zZ-a]+$/,
                    message: 'enter text'
                }
            })} />
            {errors.surname && <small style={{ color: 'red' }}>{errors.surname?.message}</small>}

            <input type="text" placeholder="enter age..." {...register('age', {
                required: 'enter user age',
                pattern: {
                    value: /^[0-9]+$/,
                    message: 'enter number'
                }
            })} />
            {errors.age && <small style={{ color: 'red' }}>{errors.age?.message}</small>}

            <input type="text" placeholder="enter email..." {...register('email', {
                required: 'enter user email',
                pattern: {
                    value: /^[A-zZ-a,@.0-9]+$/,
                    message: 'enter text'
                }
            })} />
            {errors.email && <small style={{ color: 'red' }}>{errors.email?.message}</small>}

            <input type="text" placeholder="enter password..." {...register('password', {
                required: 'enter user password',
                pattern: {
                    value: /^[A-zZ-a,0-9]+$/,
                    message: 'enter text'
                }
            })} />
            {errors.password && <small style={{ color: 'red' }}>{errors.password?.message}</small>}

            <button>Create</button>

        </MyForm>
    </div>)
})