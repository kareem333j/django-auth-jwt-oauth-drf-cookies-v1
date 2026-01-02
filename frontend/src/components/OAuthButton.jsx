
const OAuthButton = ({handleClick, text, image_src}) => {
    return (
        <>
            <button onClick={handleClick} style={{"fontSize": "16px"}} className="btn btn-light btn-lg d-flex align-items-center border rounded-1 px-4 py-2">
                <img src={image_src} alt="Google Logo" className="me-2" width="24" height="24" />
                <span className="w-100">{text}</span>
            </button>
        </>
    )
}

export default OAuthButton