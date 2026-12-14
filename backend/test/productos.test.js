const { test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { randomUUID } = require("node:crypto");
const admin = require("firebase-admin");

require("dotenv").config();

test("El catálogo permite registrar, consultar y cancelar una venta", async (t) => {
    assert.match(process.env.FIRESTORE_EMULATOR_HOST || "", /^127\.0\.0\.1:\d+$/,
        "Configura el emulador local antes de ejecutar esta prueba");
    process.env.GCLOUD_PROJECT = "demo-prueba-" + randomUUID().slice(0, 8);
    process.env.KEYS = randomUUID();
    const app = require("../index");
    const server = app.listen(0, "127.0.0.1");
    t.after(async () => {
        server.close();
        await admin.app().delete();
    });
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    async function request(path, method = "GET", body) {
        const response = await fetch(base + path, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        assert.equal(response.status, 200);
        return response.json();
    }

    const producto = { nombre: "Cuaderno", cantidad: 10, precio: 25 };
    const listado = "/productos";
    assert.equal(await request("/producto/nuevoProducto", "POST", producto), true);
    const [creado] = await request(listado);
    assert.ok(creado.id);
    assert.deepEqual(creado, { ...producto, id: creado.id });
    const cambio = { ...creado, precio: 28 };
    assert.equal(await request("/producto/updateProducto", "POST", cambio), true);
    assert.equal((await request("/producto/buscarPorId/" + creado.id)).precio, 28);

    const usuario = { nombre: "Ana", usuario: "ana", password: randomUUID() };
    assert.equal(await request("/nuevoUsuario", "POST", usuario), true);
    const [registro] = await request("/");
    assert.equal(registro.nombre, "Ana");
    assert.ok(!("password" in registro) && !("salt" in registro));

    const venta = { idUsuario: registro.id, idProducto: creado.id, cantidad: 2, total: 56 };
    assert.equal(await request("/ventas/nuevaVenta", "POST", venta), true);
    const [guardada] = await request("/ventas");
    assert.equal(guardada.total, 56);
    assert.equal(guardada.estatus, "Vendido");
    assert.equal(await request("/ventas/upEstatusVentas/" + guardada.id, "PATCH"), true);
    assert.equal((await request("/ventas/buscarPorId/" + guardada.id)).estatus, "Cancelado");
    assert.equal(await request("/ventas/borrarVenta/" + guardada.id, "DELETE"), true);
    assert.deepEqual(await request("/ventas"), []);

    assert.equal(await request("/producto/borrarProducto/" + creado.id, "DELETE"), true);
    assert.deepEqual(await request(listado), []);
    assert.equal(await request("/borrarUsuario/" + registro.id, "DELETE"), true);
});
