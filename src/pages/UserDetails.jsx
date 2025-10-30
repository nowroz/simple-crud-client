import { useLoaderData } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();
  console.log(user);

  const { name, email } = user;

  return (
    <section className="custom-container mx-auto">
      <title>{`${name} - Simple Crud`}</title>

      <h1 className="text-center text-5xl font-bold mb-2">{name}</h1>
      <h2 className="text-center text-2xl font-semibold text-gray-500">
        {email}
      </h2>
    </section>
  );
};

export default UserDetails;
