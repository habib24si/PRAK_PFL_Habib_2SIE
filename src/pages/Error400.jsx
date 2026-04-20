import ErrorPage from "./ErrorPage";

export default function Error400() {
    return (
        <ErrorPage
            errorCode="400"
            errorDescription="Bad Request"
            errorImage="⚠️"
        />
    );
}
