import { NavLink, Link } from "react-router-dom";

import SearchForm from "./SearchForm";

import { RiHomeHeartFill as HomeIcon } from "react-icons/ri";
import { CgProfile as ProfileIcon } from "react-icons/cg";
import { FaShoppingCart as CartIcon } from "react-icons/fa";
import { useSelector } from "react-redux";


import '../../styles/user/Header.css'
import { LiaCloudMoonSolid } from "react-icons/lia";


function Header() {
    const {carrito} = useSelector((state) => state.carrito);
    const { user } = useSelector((state) => state.user);
    const cartItemCount = (carrito?.habitaciones?.length || 0) + (carrito?.departamentos?.length || 0);

    const activeStyle = {
        fontWeight: '700',
        textDecoration: 'underline',
        color: '#7A68DE'
    }

    return (
        <header>
            <nav>
                <Link 
                    className="logo"
                    to="."
                >
                    <HomeIcon />
                    <span>Destino Libre</span>
                </Link>
               
                <div className="sections">
                    {user?.role === 'ADMINISTRADOR' && (
                        <NavLink 
                            to="admin"
                            style={({ isActive }) => isActive ? activeStyle : null}
                        >
                            Dashboard de administración
                        </NavLink>
                    )}
                    <NavLink 
                        to="."
                        end
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >
                        Home
                    </NavLink>
                    <NavLink 
                        to="../signin-host"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >
                        Transformate en Host
                    </NavLink>
                    <NavLink to="carrito" style={({ isActive }) => isActive ? activeStyle : null} className="cart-wrapper">
                        <CartIcon className="cart icon" />
                        {cartItemCount > 0 && (
                            <span className="cart-badge">{cartItemCount}</span>
                        )}
                    </NavLink>
                    <NavLink 
                        to="perfil"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >
                        <ProfileIcon className="icon"/>
                    </NavLink>
                </div>
            </nav>

            <SearchForm />

        </header>
    )
}

export default Header