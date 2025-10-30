import { NavLink } from "react-router";

const NavigationLink = ({ name, path }) => {
  return (
    <li>
      <NavLink
        className={({ isActive, isPending }) =>
          isPending
            ? "underline font-semibold text-gray-400"
            : isActive
              ? "underline font-semibold"
              : "no-underline font-medium"
        }
        to={path}
      >
        {name}
      </NavLink>
    </li>
  );
};

export default NavigationLink;
