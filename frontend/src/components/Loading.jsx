import Spinner from 'react-bootstrap/Spinner';

const LoadingSpinner = () => {
    return (
        <div className='d-flex justify-content-center align-items-center gap-1'>
            <Spinner animation="grow" variant="success" />
            <Spinner animation="grow" variant="danger" />
            <Spinner animation="grow" variant="warning" />
        </div>
    )
}

export default LoadingSpinner