import { Link } from "react-router-dom";

const HomePageComponent = () => {
    return (
        <>
            <div>Hello World</div>
            <Link to="/create-plan">Create Plan</Link>
        </>
    )
};

export default HomePageComponent;