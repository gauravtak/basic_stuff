import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [index, setIndex] = useState<number>(1);
  const [users, setUsers] = useState<any>([]);

  const increaseIndex = () => {
    setIndex(index + 1);
  };

  const decreaseIndex = () => {
    if (index <= 1) return;
    setIndex(index - 1);
  };

  useEffect(() => {
    const getUsers = async (): Promise<void> => {
      const response = await axios.get(
        `http://localhost:3000/users?page=${index}&limit=10`
      );
      console.log(response.data);
      if (response.data) setUsers(response.data);
    };

    getUsers();
  }, [index]);

  return (
    <div>
      <h1>Users</h1>

      <table border={1} cellPadding={8} cellSpacing={0}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users?.map((user: any) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <p>{index}</p>
        <button onClick={increaseIndex}>+</button>
        <button onClick={decreaseIndex}>-</button>
      </div>

      <p>Total users: {users?.length ?? 0}</p>
    </div>
  );
}

export default App;
