import React, { useState } from 'react';
import './App.css';
import { Intern, MyContext } from './MyContext';
import { BrowserRouter } from 'react-router-dom';
import { Routers } from './router/MyRouter';
import { User,Post } from './type/type';

function App() {
  const [users,setUser]=useState<User[]>([
    {id:1,name:'Ani',surname:'Annyan',age:25,email:'Annyan@mail.ru',password:'p1',done:false},
    {id:2,name:'Aram',surname:'Ananyan',age:19,email:'Ananyan@mail.ru',password:'p2',done:false},
    {id:3,name:'Aren',surname:'Asatryan',age:20,email:'Asatryan@mail.ru',password:'p3',done:false},
    {id:4,name:'Anush',surname:'Annetyan',age:23,email:'Anet@mail.ru',password:'111',done:false},
    {id:5,name:'Alex',surname:'Alexyan',age:21,email:'Alex@mail.ru',password:'222',done:false}

  ])
  const [post,setPost]=useState<Post[]>([
    {id:1,title:'Curious',body:'He are so curious man',userId:1},
    {id:2,title:'Interest',body:'She have more interest',userId:2},
    {id:3,title:'Somebody',body:'This man was uncnown',userId:3},
    {id:5,title:'Finance',body:'In the India finance economy was critical',userId:1},
    {id:4,title:'Study',body:'Now study doing in it ',userId:3},
    {id:6,title:'Earth',body:'We must think and save earth ',userId:2},
    {id:7,title:'Films',body:'Soon we can see new movie of Angelina Jolie ',userId:4},
    {id:8,title:'Education',body:'Now our children will gone to school, congratulations!',userId:5},
    {id:9,title:'Education',body:'Lorem ipsum dolor sit amet consectetur at aut doloremque placeat?',userId:5},
    {id:10,title:'Education',body:' Sequi velit ratione tenetur suscipit, nihil hic.',userId:4},




  ])
  const createUser=(data:User):void=>{
  if(users.find(el=>el.email==data.email)){
    alert('enter other email')
  }
  else{

    setUser([...users,{...data,id:Date.now()}])
  }
  }
  const createPost=(obj:Post):void=>{
    setPost([...post,{...obj,id:Date.now()}])
  
}
  const del=(id:number):void=>{
    setPost([...post.filter(el=>el.id!=id)])
  }
  return (
    <div className="App">
      <MyContext.Provider value={{users,post,del,createUser,createPost}as Intern}>
        <BrowserRouter>
        <Routers/>
        </BrowserRouter>
      </MyContext.Provider>
    </div>
  );
}

export default App;
