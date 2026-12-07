interface ErrorMessageProps {
    message: string
}
function ErrorMessage({message}: ErrorMessageProps){
    return (

        <div>Описание: {message}</div>

    )
}

export default ErrorMessage