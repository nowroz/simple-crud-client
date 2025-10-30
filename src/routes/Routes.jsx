import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import AddUser from "../pages/AddUser";
import Users from "../pages/Users";
import UserDetails from "../pages/UserDetails";
import UpdateUser from "../pages/UpdateUser";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "add-user",
        Component: AddUser,
      },
      {
        path: "users",
        loader: () => fetch("http://localhost:3000/users"),
        Component: Users,
        hydrateFallbackElement: (
          <h1 className="custom-container mx-auto text-center text-5xl font-bold">
            Loading...
          </h1>
        ),
      },
      {
        path: "user-details/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/users/${params.id}`),
        Component: UserDetails,
        hydrateFallbackElement: (
          <h1 className="custom-container mx-auto text-center text-5xl font-bold">
            Loading...
          </h1>
        ),
      },
      {
        path: "update/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/users/${params.id}`),
        Component: UpdateUser,
        hydrateFallbackElement: (
          <h1 className="custom-container mx-auto text-center text-5xl font-bold">
            Loading...
          </h1>
        ),
      },
    ],
  },
]);

export default router;
