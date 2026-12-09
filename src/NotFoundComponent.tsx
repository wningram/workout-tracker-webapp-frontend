import { useNavigate } from "react-router-dom"


const NotFoundComponent = () => {
    const navigate = useNavigate();

    return (
        <>
            <h1>Error - 404</h1>
            <p>Page not found.</p>
            <a onClick={() => { navigate(-1) }} className="cursor-pointer m-2">Go Back</a>
        </>
    )
};

export default NotFoundComponent;