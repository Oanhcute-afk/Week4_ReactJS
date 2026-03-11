import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const url = "https://jsonplaceholder.typicode.com/users";
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userid, setUserId] = useState("");
  const [filter, setFilter] = useState([]);
  const [search, setSearch] = useState("");

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const API = "https://jsonplaceholder.typicode.com/todos";

  // useEffect(()=>{
  //Bai1-2
  //   async function fetchdata() {
  //   try{
      
  //     var res = await fetch(url);
  //     var data = await res.json();
  //     if(!res.ok){
  //       throw new Error("Error networking...");
  //     }
  //     console.log(data);
  //     setData(data);
  //   }
  
  //   catch(err){
  //     setError(err.message);
  //   }finally{
  //     setTimeout(()=>{
  //       setLoading(false)
  //     },1000);
  //   }
  // }
  //   fetchdata();

  //Bai 3
  //  if (!userid) return;

  //   if (userid < 1 || userid > 10) {
  //     setError("User Id is not valid");
  //     setData(null);
  //     return;
  //   }

  //   const fetchUser = async () => {
  //     try {

  //       const res = await fetch(
  //         `https://jsonplaceholder.typicode.com/users/${userid}`
  //       );

  //       const user = await res.json();

  //       setData(user);
  //       setError(null);

  //     } catch (err) {
  //       setError(err.message);
  //     }
  //   };

  //   fetchUser();
  // }, [userid]);
  //bai4
  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/posts")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setData(data);
  //       setFilter(data);
  //     });
  // }, []);

  //  const handleSearch = (e) => {
  //   const value = e.target.value;
  //   setSearch(value);

  //   const result = data.filter((post) =>
  //     post.title.toLowerCase().includes(value.toLowerCase())
  //   );

  //   setFilter(result);
  // };
   useEffect(() => {
    fetch(API + "?_limit=5")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  const addTodo = async () => {
    const res = await fetch(API, {
      method: "POST",
      body: JSON.stringify({
        title: title,
        completed: false
      }),
      headers: {
        "Content-Type": "application/json"
      }
    });


  const newTodo = await res.json();

    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    setTodos(todos.filter((todo) => todo.id !== id));
  };
  
  return (
    <>
     {/* {
      loading? (<p>Loading...</p>):
      (error===null? (
        data.map((items)=>{
          return <div>
            <p>{items.name}</p>
            <p>{items.email}</p>
          </div>
        })
      )
    :(<p>Error Networking...</p>))
     }  */}

     {/* <h2>Search User</h2>

      <input
        type="number"
        placeholder="Enter user id (1-10)"
        value={userid}
        onChange={(e) => setUserId(e.target.value)}
      />

      {error && <p>{error}</p>}

      {data && (
        <div>
          <p>Name: {data.name}</p>
          <p>Phone: {data.phone}</p>
          <p>Email: {data.email}</p>
        </div>
      )} */}

      {/* <input
        type="text"
        placeholder="Search title..."
        value={search}
        onChange={handleSearch}
      />

      {filter.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <hr />
        </div>
      ))} */}

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
      />

      <button onClick={addTodo}>Add</button>

      {todos.map((todo) => (
        <div key={todo.id}>
          {todo.title}
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </>
  )
}

export default App