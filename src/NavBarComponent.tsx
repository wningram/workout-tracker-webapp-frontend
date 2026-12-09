import HomePageComponent from "./HomePageComponent";

import { useNavigate } from "react-router-dom";


const NavBarComponent = () => {
    const navigate = useNavigate();

    const linkHoverAnimationCss = 'transition-colors duration-300 ease-in-out';

    return (
        <>
            <div className="flex max-h-20 h-10 min-h-8 bg-surface border border-border border-b-5 mb-5">
                <a className={'min-w-12 mx-1 my-auto hover:text-accent ' + linkHoverAnimationCss} href="/">Home</a>
                <a className={"min-w-24 mx-1 my-auto hover:text-accent " + linkHoverAnimationCss} href="/create-plan">Create Plan</a>
                <button
                    className={`
                        mx-1 ml-auto my-auto
                        py-1 px-4
                        border rounded-md border-accent-border
                        bg-accent hover:bg-accent-border text-gray-800 active:bg-accent-bg active:text-gray-500
                        ${linkHoverAnimationCss} hover:cursor-pointer
                    `}
                    onClick={() => { navigate('/') }}> {/* TODO Change to workout plan page when impl*/}

                    Today
                </button>
            </div>
        </>
    )
};

export default NavBarComponent;