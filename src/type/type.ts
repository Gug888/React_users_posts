export type User={
    id:number
    name:string
    surname:string
    age:number
    email:string
    password:string
    done:boolean
}
export type Post={
    id:number
    title:string
    body:string
    userId:number
}