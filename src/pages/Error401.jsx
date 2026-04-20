import ErrorPage from "./ErrorPage";

export default function Error401() {
    return (
        <ErrorPage
            errorCode="401"
            errorDescription="Unauthorized Access"
            errorImage="🔒"
        />
    );
}
