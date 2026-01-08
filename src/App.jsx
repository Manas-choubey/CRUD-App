import React, { useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    if (!firstName || !lastName) 
      return;

    if (editId !== null) {
      const updatedUsers = users.map((user) => {
        if (user.id === editId) {
          return { 
            ...user,
            firstName:firstName, 
            lastName:lastName,};
        }
        return user;
      });
      setUsers(updatedUsers);
      setEditId(null);
    } else {
      const newUser = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName

      }
      setUsers([...users,newUser])
      
    }

    setFirstName("");
    setLastName("");
  };

  const handleEdit = (user) => {
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setEditId(user.id);
  };

  const handleDelete = (id) => {
    const filteredUsers = users.filter((user) => user.id!== id);
    setUsers(filteredUsers);
  };

  
  let buttonText = "Save";
  if (editId !== null) {
    buttonText = "Update";
  }

  let userContent;
  if (users.length === 0) {
    userContent = <p>No users added</p>;
  } else {
    userContent = (
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <p>
              <b>Full Name:</b> {user.firstName} {user.lastName}
            </p>
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user.id)}>Delete</button>
            <hr />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h2>CRUD App</h2>

      <input
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSubmit}>{buttonText}</button>

      <hr />
      <h3>User Details:</h3>

      {userContent}
    </div>
  );
};

export default App;
