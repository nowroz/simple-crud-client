import { useLoaderData } from "react-router";
import UserCard from "../components/userCard/UserCard";
import { useState } from "react";

const Users = () => {
  const fetchedUsers = useLoaderData();
  const [users, setUsers] = useState(fetchedUsers);

  console.log(users);

  return (
    <section className="custom-container mx-auto">
      <title>Users - Simple Crud</title>

      <h1 className="text-center text-5xl font-bold mb-10">Users</h1>

      <div className="grid grid-cols-3 gap-6">
        {users.map((user) => (
          <UserCard
            key={user._id}
            user={user}
            usersManager={[users, setUsers]}
          ></UserCard>
        ))}
      </div>
    </section>
  );
};

export default Users;
