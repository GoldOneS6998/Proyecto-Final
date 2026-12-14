import Link from "next/link";

export const sections = [
    {
        "name": "Productos",
        "list": "/productos/mostrar",
        "add": "/productos/nuevoProducto",
        "description": "Agrega artículos y revisa existencias y precios."
    },
    {
        "name": "Usuarios",
        "list": "/users/mostrar",
        "add": "/users/nuevoUsuario",
        "description": "Registra a las personas que realizan compras."
    },
    {
        "name": "Ventas",
        "list": "/ventas/mostrar",
        "add": "/ventas/nuevaVenta",
        "description": "Consulta los importes y cancela operaciones."
    }
];

export default function Menu() {
    return (
        <nav className="navbar navbar-dark bg-dark" aria-label="Principal">
            <div className="container gap-2">
                <Link className="navbar-brand fw-semibold" href="/">Registro de ventas</Link>
                <ul className="nav gap-3">
                    {sections.map(({ name, list }) => (
                        <li key={list}><Link className="text-white" href={list}>{name}</Link></li>
                    ))}
                    <li><Link className="text-white" href="/noticias">Universidades</Link></li>
                </ul>
            </div>
        </nav>
    );
}
