import { useState } from "react";
import { users as usersData } from "./Users";
import SingleUserComponent from "./SingleUserComponent.jsx";


const AllUsersComponent = () => {
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  const addAllUsers = () => {
    setUsers(usersData);
    setShowUsers(true);
  };

  const deleteAllUsers = () => {
    setUsers([]);
    setShowUsers(false);
  };

  const deleteUser = (id) => {
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);

    if (updatedUsers.length === 0) {
      setShowUsers(false);
    }
  };

  return (
    <div>
      <h2>User Management</h2>

      {!showUsers && (
        <button onClick={addAllUsers}>Add All Users</button>
      )}

      {showUsers && (
        <>
          <button onClick={deleteAllUsers}>Delete All Users</button>

          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <SingleUserComponent
                  key={user.id}
                  user={user}
                  deleteUser={deleteUser}
                />
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default AllUsersComponent;
