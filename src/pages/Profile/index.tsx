import { log } from "console";
import React, { useContext, useEffect, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { MyContext } from "../../MyContext";
import { Post, User } from "../../type/type";
import { MyDiv } from "../../style";
export const Profile: React.FC = React.memo((): JSX.Element => {
    const navigate = useNavigate()
    const { users, post, del } = useContext(MyContext)
    const params = useParams()
    const [use, setUs] = useState<User>({} as User)
    const [ese, setEse] = useState<Post>({} as Post)
    useEffect(() => {
        if (params.id) {
            const sun = users.find(el => el.id == Number(params.id))
            const dex = post.find(ele => ele.userId == sun?.id)
            if (sun) {
                setUs(sun)
                if (dex) {
                    setEse(dex)

                }

            }
            else {
                navigate('/')
            }
        }
    }, [params])


    return (<MyDiv>
        <h1>Profile</h1>
        <h2 style={{ fontFamily: 'gabriola', fontSize: '40px' }}>{use.name} {use.surname}  </h2>
        <hr />
        {post.map(ely => {
            if (ely.userId == use.id) {
                return (<p key={ely.id} style={{ color: 'green', fontFamily: "cursive" }}>
                    Post` {ely.title} :{ely.body} <button className="btn btn-danger" onClick={() => del(ely.id)}>&times;</button></p>)
            }
        })}
        <hr />
        <Outlet />
    </MyDiv>)
})