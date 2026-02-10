import { useState } from "react";
import "./style.css";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, task]);
    }

    setTask("");
  };

  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const handleEdit = (index) => {
    setTask(todos[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div>
        <input
          type="text"
          placeholder="Enter Your TO-DO"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAddOrUpdate}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <div>
              <button onClick={() => handleEdit(index)}>Edit</button>
              <button
                className="delete-todo-btn"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
























// import { useState ,useEffect } from "react";


// function Counter(){

//     const[count,setcount] = useState(0);
//     // const [products, setproducts] = useState(0);
//     // const [isloggedIn, setLoggedIn] = useState(false);



//     useEffect(() =>{
//         document.title =`you clicked ${count} times`;

//     })

//     return(
//         <>
//           <h1> Counter: {count}</h1>
//           <button onClick={()=> setcount(count+1)}>click here</button>
//         </>
//     );
    

// }

// export default Counter;