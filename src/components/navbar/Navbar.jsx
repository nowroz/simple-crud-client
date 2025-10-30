import navPaths from "../../paths/navPaths";
import NavigationLink from "../navigationLink/NavigationLink";

const Navbar = () => {
  return (
    <nav className="custom-container mx-auto py-4 flex justify-between items-center">
      <h3 className="text-3xl font-bold">Navbar</h3>
      <ul className="flex items-center gap-8">
        {navPaths.map((navPath) => (
          <NavigationLink
            key={navPath.id}
            name={navPath.name}
            path={navPath.path}
          ></NavigationLink>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
