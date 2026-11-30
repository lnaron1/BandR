import { useParams } from "react-router"

function BandPage() {
    let params = useParams();
    return (
        <div>BandPage {params.bid}</div>
    )
}

export default BandPage