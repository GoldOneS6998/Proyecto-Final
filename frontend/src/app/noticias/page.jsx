export const dynamic = "force-dynamic";

import axios from "axios";
import Link from 'next/link';

async function universidadesMexico() {
    const url="http://universities.hipolabs.com/search?country=Mexico";
    try {
        const {data} = await axios.get(url, { timeout: 5000 });
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

export default async function Noticias() {
    var universidades=await universidadesMexico();
    return (
        <div>
            <h1>Universidades de México</h1>
            {!universidades.length && <p>El directorio no está disponible en este momento.</p>}
            <table className="table">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Universidad</th>
                        <th>Web</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        universidades.map((universidad,i)=>(
                            <tr key={i}>
                                <td>{i+1}</td>
                                <td>
                                    <Link href={`/noticias/${universidad.name}`}>{universidad.name}</Link>
                                </td>
                                <td>
                                    <Link href={`${universidad.web_pages[0]}`}>{universidad.web_pages[0]}</Link>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}
