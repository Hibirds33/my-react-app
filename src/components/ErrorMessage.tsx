interface ErrorMessageProps {
    message: string
}
function ErrorMessage({message}: ErrorMessageProps){
    return (

<<<<<<< HEAD
        <div>Описание: {message}</div>
=======
        <>
        <h1>Ошибка!!</h1>
        <div>{message}</div>
        </>
>>>>>>> frontend-updates

    )
}

export default ErrorMessage