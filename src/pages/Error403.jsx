import ErrorPage from "./ErrorPage";

export default function Error403() {
    return (
        <ErrorPage
            errorCode="403"
            errorDescription="Forbidden"
            errorImage="🚫"
        />
    );
}
