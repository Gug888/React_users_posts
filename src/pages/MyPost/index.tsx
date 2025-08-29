import React, { useContext } from "react";
import { MyForm } from "../../style";
import { MyContext } from "../../MyContext";
import { Post } from "../../type/type";
import { useForm } from "react-hook-form";

export const MyPost: React.FC = React.memo((): JSX.Element => {
    const { users, createPost,post } = useContext(MyContext)
    const { register, handleSubmit, reset, formState: { errors } } = useForm<Post>()
    const save = (data: Post): void => {
        createPost(data)
        reset()
    }
    return (<div>
        <h1>Create Post</h1>
        <MyForm onSubmit={handleSubmit(save)}>
            <input type="text" placeholder="enter post title" {...register('title', { required: 'enter text' })} />
            {errors.title && <small style={{ color: 'red' }}>{errors.title?.message}</small>}
            <input type="text" placeholder="enter body(your comment)" {...register('body', { required: 'enter your comment' })} />
            {errors.body && <small style={{ color: 'red' }}>{errors.body?.message}</small>}
            <select  {...register('userId', { required: 'enter who do post' })}>
            <option key={users.find(el=>el.done==true)?.id} value={users.find(el=>el.done==true)?.id}>{users.find(el=>el.done==true)?.name}</option>
            </select>
            {errors.userId && <small style={{ color: 'red' }}>{errors.userId?.message}</small>}

            <button>Send Post</button>
        </MyForm>

    </div>)
})