import { Link, useParams } from 'react-router';
import { clp } from '../pricing';

export default function Resultado(){const {estado}=useParams();const pedido=JSON.parse(sessionStorage.getItem('ra_ultimo_pedido_v13')||'null') as {id:number;nombre:string;total:number}|null;return <section><h1>{estado==='exito'?'Pedido registrado':'No se pudo completar el pedido'}</h1>{estado==='exito'?<p>Gracias, {pedido?.nombre}. Tu solicitud #{pedido?.id} por {clp(pedido?.total||0)} fue registrada en la base de datos como demostración.</p>:<p>Revisa los datos y vuelve a intentarlo.</p>}{estado!=='exito'&&<Link className="btn btn-outline-primary me-2" to="/checkout">Reintentar checkout</Link>}<Link className="btn btn-primary" to="/">Volver al inicio</Link></section>}
