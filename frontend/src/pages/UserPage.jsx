import { useParams } from 'react-router'

function UserPage() {
    let params = useParams();
    return (
        <div>UserPage {params.uid}</div>
    )
}

export default UserPage