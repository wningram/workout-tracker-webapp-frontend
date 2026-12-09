import HomePageComponent from "./HomePageComponent";

import { Link } from "react-router-dom";


const NavBarComponent = () => {
    return (
        <>
            <div className="flex max-h-20 h-10 min-h-8 bg-surface border border-border border-b-5 mb-5">
                <a className='mx-1 my-auto' href="/">Home</a>
                <a className="mx-1 my-auto" href="/create-plan">Create Plan</a>
                <a className="mx-1 ml-auto my-auto border rounded-md py-1 pl-4 pr-1 border-accent-border bg-accent text-gray-800 hover:bg-accent-border" href="/">Today</a>
            </div>
        </>
    )
};

export default NavBarComponent;