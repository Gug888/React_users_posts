import React from "react";
import { Post, User } from "../type/type";
export interface Intern{
    users:User[]
    post:Post[]
    createUser:Function
    createPost:Function
    del:Function
}
export const MyContext=React.createContext<Intern>({}as Intern)