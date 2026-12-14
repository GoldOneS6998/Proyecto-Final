![Registro de ventas · Del catálogo al registro de una operación](./docs/portada.svg)

# Registro de ventas · Usuarios, productos y ventas

El panel permite crear un usuario y un producto, registrar una venta y consultar o cancelar la operación. La API incluye sesiones de Express y los datos se almacenan en Firestore.

[Interfaz](./frontend/src/app) · [Rutas HTTP](./backend/routes) · [Acceso a datos](./backend/DB) · [Pruebas](./backend/test/productos.test.js)

## Demostración local

Usa Node.js 22 o 24, npm, Java 21 o posterior y la CLI de Firebase. Ejecuta los siguientes bloques en tres terminales desde la raíz del repositorio. La demostración usa datos ficticios y puede comenzar con la base vacía.

**1. Emulador de Firestore** en el puerto 8080

```sh
firebase emulators:start --only firestore --project demo-registro-ventas
```

**2. API de Express** en el puerto 3000

```sh
cd backend
npm ci
npm run setup:local
npm test
npm start
```

El comando de configuración solo se ejecuta la primera vez y evita sobrescribir un archivo `.env` existente. La prueba crea y edita un producto, registra un usuario, da de alta una venta, comprueba su cancelación y limpia los registros en el emulador. No guardes archivos de claves en el repositorio.

**3. Interfaz de Next.js** en el puerto 3001

```sh
cd frontend
npm ci
npm run dev
```

Abre [el panel](http://localhost:3001). Crea el producto **Cuaderno**, con 10 unidades y precio de 25, y comprueba el resultado en [la API](http://localhost:3000/productos). Después agrega un usuario ficticio y registra una venta.

## Ciclo de una venta

La [prueba HTTP](./backend/test/productos.test.js) registra dos unidades de un producto con precio de 28 y comprueba un total de 56. Después de solicitar la cancelación, la venta sigue disponible con el estado `Cancelado`.

| Operación | Solicitud |
| --- | --- |
| Registrar | `POST /ventas/nuevaVenta` |
| Consultar | `GET /ventas/buscarPorId/:id` |
| Cancelar | `PATCH /ventas/upEstatusVentas/:id` |
| Eliminar | `DELETE /ventas/borrarVenta/:id` |

## Alcance

Práctica para uso local con datos de ejemplo. Las rutas de escritura requieren controles de acceso adicionales antes de exponer el servidor. El total se calcula en el cliente. No hay conciliación de existencias ni procesamiento de pagos. Las sesiones se almacenan en memoria. La sección de universidades es un ejercicio separado que consulta un servicio externo. Los puertos coinciden con los del otro proyecto de ventas, así que ejecuta solo uno a la vez.
