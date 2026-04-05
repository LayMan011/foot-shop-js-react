import {useParams, useNavigate} from 'react-router-dom'

function Movie() {
    const {title} = useParams();
    const navigate = useNavigate();
    // console.log(value);

    const handleGoBack = () => {
        navigate(-1);
    }
    return <>
        <h1>Some move {title}</h1>
        <button className='btn' onClick={handleGoBack}>Go back</button>
    </>
}

export {Movie}