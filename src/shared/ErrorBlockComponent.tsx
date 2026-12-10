interface ErrorBlockComponentProps {
    message?: string;
};

const ErrorBlockComponent = (props?: ErrorBlockComponentProps) => {
    return (
        <div className="bg-yellow-200 py-4" >
            <h4 className="text-error" >{props?.message || 'Data Unavailable'}</h4>
        </div>
    );
};

export default ErrorBlockComponent;