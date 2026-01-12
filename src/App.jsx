import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

   const fetchData = async () => {
     try {
       const res = await axios.get("http://3.106.206.48:5000/api/v1/users");
       setData(res.data.data); 
     } catch (err) {
       console.error("API Error:", err);
     }
   };

  useEffect(() => {
  fetchData();
}, []); // run once on mount


  const handleSubmit = (e) => {
      e.preventDefault();

    axios.post("http://3.106.206.48:5000/api/v1/users/create", {
      name:name,
      email:email
    }
    ).then((res) => {
      console.log(res.data);
    })
    fetchData();
  }

  const handleDelete = (id) => {
    axios.delete(`http://3.106.206.48:5000/api/v1/users/deleteuser/${id}`).then((res) => {
      console.log(res.data);
    })
      fetchData();
  }

  const handleEdit = () => {
     axios.put(`http://3.106.206.48:5000/api/v1/users/edituser/:${id}`, {
      name:name,
      email:email
    }).then((res) => {
      console.log(res.data);    
    })
      fetchData()
  }

  return (
    <>
      <h1>Homepage</h1>

      <table border="1">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {data.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td><button onClick={handleEdit}>Edit</button></td>
              <td><button onClick={(id) => handleDelete(user.id)}>Delete</button></td>
              
            </tr>
          ))}
        </tbody>
      </table>
       <form onSubmit = {handleSubmit}>
          <h2>Create User</h2>
          <input type="text" placeholder="type Name" onChange={(e) => setName(e.target.value) }></input>
          <input type="text" placeholder="type Email" onChange={(e) => setEmail(e.target.value) }></input>
          <button>Submit</button>
        </form>
    </>
  );
}

export default App;
