"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function CancelarVenta({ id }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    async function cancelar() {
        if (!window.confirm("¿Cancelar esta venta?")) return;
        setBusy(true);
        setError("");
        try {
            const { data } = await axios.patch("http://localhost:3000/ventas/upEstatusVentas/" + id);
            if (!data) throw new Error();
            router.refresh();
        } catch {
            setError("No se pudo cancelar la venta.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={cancelar}>
                {busy ? "Cancelando…" : "Cancelar"}
            </button>
            {error && <span role="alert">{error}</span>}
        </>
    );
}
