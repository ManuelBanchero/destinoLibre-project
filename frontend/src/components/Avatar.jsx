import { IoPersonSharp } from "react-icons/io5"
import { getRandomColor } from '../utils'
import { clsx } from 'clsx'
import '../styles/Avatar.css'

export default function Avatar({ src, alt, children }) {
    
    const initialsClass = !src && !alt && children &&  'avatar-letters'
    const anonymousClass = !src && !alt && !children && 'avatar-icon'
    const backgroundColor = !src && !alt && getRandomColor()
    const avatarClass = clsx('avatar', initialsClass, anonymousClass, backgroundColor)
    
    function getContent() {
        if (initialsClass) return children.toUpperCase()
        if(anonymousClass) return <IoPersonSharp />
        return <img src={src} alt={alt || 'Host profile photo'}/>
    }
    
    return (
        <div className={avatarClass}>
            {getContent()}
        </div>
    )
}

/* 
    - Si el avatar recibe un src & alt -> Utiliza la imagen que recibío para cargarla

    - Si el avatar no recibe una imagen, pero recibe un children -> El children debe 
    ser las iniciales del usuario, entonces las utiliza.
    
    - Si no recibe ninguna de las propiedades menciondas, muestra un ICON de un perfil
    de usuairo
*/