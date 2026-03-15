import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <div className="flex bg-gray-800 px-8 text-white justify-between w-full items-center py-4 font-bold   ">
            <NavLink className={(e) => e.isActive ? "text-red-500" : ""} to="/">Home</NavLink>
            <NavLink className={(e) => e.isActive ? "text-red-500" : ""} to="/create">Create Post</NavLink>
        </div>
    )
}

export default Navbar;