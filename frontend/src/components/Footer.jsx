function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="footer-brand">
                    <h3>Destino Libre</h3>
                    <p>Tu próximo destino, sin límites.</p>
                </div>

                <div className="footer-copy">
                    <p>&copy; {new Date().getFullYear()} Destino Libre. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer