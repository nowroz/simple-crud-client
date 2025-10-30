const AddUser = () => {
  const handleAddUser = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value.trim();
    const email = form.email.value.trim();

    console.log("AddUser:", name, email);

    const newUser = { name, email };

    // add user to database
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Received data after post:", data);

        if (data.insertedId) {
          form.reset();
          alert("User has been added successfully.");
        }
      })
      .catch((error) => console.error(error.message));
  };

  return (
    <section className="custom-container mx-auto">
      <title>Add User - Simple Crud</title>
      <h1 className="text-center text-5xl font-bold">Add User</h1>
      <form onSubmit={handleAddUser} className="w-1/3 mx-auto my-10">
        <fieldset className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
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
              placeholder="Email"
              className="border border-gray-200 px-3 py-1 rounded focus:outline-gray-200"
            />
          </div>
          <button className="border border-gray-200 px-3 py-1 shadow rounded cursor-pointer active:scale-[99%] active:shadow-none">
            Add User
          </button>
        </fieldset>
      </form>
    </section>
  );
};

export default AddUser;
