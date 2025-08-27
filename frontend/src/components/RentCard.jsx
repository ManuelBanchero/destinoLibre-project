import { FaStar as StarIcon } from "react-icons/fa";
import { useState,useEffect } from "react";
import { getImagenById } from "../api";
import { useSelector } from "react-redux";

import '../styles/RentCard.css'
import { Link } from "react-router-dom"

function RentCard({ img, place, rate, type, amenities, price, id }) {
    const [src, setSrc] = useState(false);
    const { user } = useSelector((state) => state.user);

    useEffect(() => {
        async function fetchImage() {
            if (img) {
                const image = await getImagenById(img, user.access_token);
                setSrc(URL.createObjectURL(image));
            }
        }
        fetchImage();
    }, [img, user.access_token]);

    
    return (
        <Link to={`/app/alojamientos/${id}?type=${type}`}>
            <div className="rent-card">
                <div className="img-container">
                    <img src={src} onError={() => setSrc(true)} alt={place}/>
                    {src && <p>Error loading image</p>}
                </div>
                <div className="info">
                    <div className="row">
                        <p>{place}</p>
                        <span>
                            <StarIcon className="icon"/>
                            {rate}
                        </span>
                    </div>
                    <p className="type" style={{ textTransform: "capitalize"}}>{type}</p>
                    <p className="amenities">{amenities}</p>
                    <p className="price">{type === 'hotel' && <span>Desde </span>}${price} <span>por noche</span></p>
                </div>
            </div>
        </Link>
    )
}

export default RentCard