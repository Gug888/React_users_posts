import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../../MyContext";
import { useForm } from "react-hook-form";
import { User } from "../../type/type";
import { MyForm } from "../../style";


export const Login: React.FC = React.memo((): JSX.Element => {
    const navigate = useNavigate()
    const { users } = useContext(MyContext)
    const { register, handleSubmit, setError, formState: { errors } } = useForm<User>()
    const save = (data: User) => {
        
        const ut = users.find(el => el.email == data.email && el.password == data.password)
        if (ut) {
            if(users.find(el => el.email == data.email && el.password == data.password)){
                users.filter(el=>el.done=true&&el.email==data.email)
            }
                console.log(users);
            navigate('/profile/' + ut.id)
        }
        else {
            setError("password", { message: 'enter valid email and password' })
        }
    }
    return (<div>
        <MyForm onSubmit={handleSubmit(save)}>
            {errors.password && <small style={{ color: 'red', letterSpacing: '2px', fontSize: '18px' }}>{errors.password?.message}</small>}
            <input type="text" placeholder="enter email" {...register('email', { required: 'enter email' })} />
            <input type="text" placeholder="enter password" {...register('password', { required: 'enter password' })} />
            <button>Enter</button>
        </MyForm>
    </div>)
})