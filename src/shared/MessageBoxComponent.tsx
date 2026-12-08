interface MessageBoxComponentProps {
    title?: string;
    message: string;
    onOkCallback: () => void;
}

const MessageBoxComponent = (props: MessageBoxComponentProps) => {
    return (
        <>
            <div className="flex min-h-svh max-h-dvh items-center justify-center">
                <div className="shadow-2xl surface fixed top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 rounded-md w-100 h-65 border-(--border) border-2 grid grid-cols-1 grid-rows-5 justify-center">
                    <h2 className="bg-border row-span-1 p-2">{props.title || "Message"}</h2>
                    <span className="justify-self-center items-center flex row-span-3">{props.message || "Test message content."}</span>
                    <button className="rounded-b-md border-0" onClick={props.onOkCallback}>Ok</button>
                </div>
            </div>
        </>
    )
};

export default MessageBoxComponent;