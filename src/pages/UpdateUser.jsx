import { useLoaderData } from "react-router";

const UpdateUser = () => {
  const user = useLoaderData();
  console.log(user);

  const { _id: id, name, email } = user;

  const handleUpdateUser = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value.trim();
    const email = form.email.value.trim();

    console.log("UpdateUser:", name, email);

    const updatedUser = { name, email };

    fetch(`http://localhost:3000/users/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Data after update:", data);

        if (data.modifiedCount) {
          alert("successfully updated user informtaion.");
        }
      })
      .catch((error) => console.error(error.message));
  };

  return (
    <section className="custom-container mx-auto">
      <title>Edit User - Simple Crud</title>
      <h1 className="text-center text-5xl font-bold">Edit User</h1>
      <form onSubmit={handleUpdateUser} className="w-1/3 mx-auto my-10">
        <fieldset className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              defaultValue={name}
              placeholder="Name"
              className="border border-gray-200 px-3 py-1 rounded focus:outline-gray-200"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              defaultValue={email}
              placeholder="Email"
              className="border border-gray-200 px-3 py-1 rounded focus:outline-gray-200"
            />
          </div>
          <button className="border border-gray-200 px-3 py-1 shadow rounded cursor-pointer active:scale-[99%] active:shadow-none">
            Update
          </button>
        </fieldset>
      </form>
    </section>
  );
};

export default UpdateUser;
