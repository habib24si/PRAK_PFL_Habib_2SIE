import ErrorPage from "./ErrorPage";

export default function Error404() {
    return (
        <ErrorPage
            errorCode="404"
            errorDescription="Page Not Found"
            errorImage="🔍"
        />
    );
}
