import { IoPencilSharp } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router";

const UserCard = ({ user, usersManager }) => {
  const { _id: id, name, email } = user;
  const [users, setUsers] = usersManager;

  const handleDeleteUser = (id) => {
    console.log("About to delete user with id:", id);

    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.deletedCount) {
          alert("User has been successfully deleted.");

          const remainingUsers = users.filter((user) => user._id !== id);

          console.log(remainingUsers);
          setUsers(remainingUsers);
        } else {
          alert("Could not find user.");
        }
      });
  };

  return (
    <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
      <div>
        <h4>
          <Link to={`/user-details/${id}`}>{name}</Link>
        </h4>
        <h4>{email}</h4>
      </div>
      <div className="flex items-center gap-4">
        <Link to={`/update/${id}`} title="Edit">
          <IoPencilSharp></IoPencilSharp>
        </Link>
        <button
          onClick={() => handleDeleteUser(id)}
          className="cursor-pointer"
          title="Delete"
        >
          <MdDelete></MdDelete>
        </button>
      </div>
    </div>
  );
};

export default UserCard;
