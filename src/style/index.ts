import { styled } from "styled-components";

export const MyTable = styled.table`
background:${props => props.theme.main};
border:2px solid black;
border-collapse:collapse;
color:${props => props.theme.jet};
th{
    border:1px solid black;
    letter-spacing:1px;
    color:black;
},
td{
    border:1px solid black;
}
`
export const theme = {
    main: '',
    jet: ''
}
export const MyForm = styled.form`
display:flex;
flex-direction:column;
align-items:center;
input{
    padding:10px;
    border-radius:10px;
    width:25%;
    background-color:#fce943;
    &:hover{
        background:orange;
    }
}
button{
    font-family:gabriola;
    font-size:20px;
    font-weight:bold;
    padding:5px;
    border-radius:10px;
    letter-spacing:1px;
    width:20%;
    background:#3ca943;
    &:hover{
        background-color:#fcc543;
    }
}
select{
    padding:10px;
    border-radius:10px;
    width:25%; 
    background-color:#fce943;
    &:hover{
        background:yelow;
    }
    option{
        background:#fce943;
        &:hover{
            background:orange;
        }

}

}
`
export const MyDiv = styled.div`
display:flex;
flex-direction:column;
`