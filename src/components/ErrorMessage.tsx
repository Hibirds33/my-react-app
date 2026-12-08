interface ErrorMessageProps {
    message: string
}
function ErrorMessage({message}: ErrorMessageProps){
    return (
        <>
            <h1>Ошибка!!</h1>
            <div>Описание: {message}</div>
        </>
    )
}

export default ErrorMessage