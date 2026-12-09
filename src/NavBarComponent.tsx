import HomePageComponent from "./HomePageComponent";
import CreateWorkoutPlanComponent from "./CreateWorkoutPlanComponent";

import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const NavBarComponent = () => {
    const navigate = useNavigate();

    const linkHoverAnimationCss = 'transition-colors duration-300 ease-in-out';

    const navigate = useNavigate();

    const linkHoverAnimationCss = 'transition-colors duration-300 ease-in-out';

    return (
        <>
            <div className="flex max-h-20 min-h-4 bg-surface border border-border border-b-5 mb-1">
                <Link className={'min-w-12 mx-1 my-auto hover:text-accent ' + linkHoverAnimationCss} to='/'>Home</Link>
                <Link className={"min-w-24 mx-1 my-auto hover:text-accent " + linkHoverAnimationCss} to='/create-plan'>Create Plan</Link>
                <Link
                    className={`
                        mx-1 ml-auto my-auto
                        py-1 px-4
                        border rounded-md border-accent-border
                        bg-accent hover:bg-accent-border text-gray-800 active:bg-accent-bg active:text-gray-500
                        ${linkHoverAnimationCss} hover:cursor-pointer
                    `}
                    to='/'> {/* TODO Change to workout plan page when impl*/}

                    Today
                </Link>
            </div>
        </>
    )
};

export default NavBarComponent;