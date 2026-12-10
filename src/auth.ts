export type Rol='admin'|'user';
export type Sesion={id:number;usuario:string;nombre:string;rol:Rol;expira:number};
export function validarSesion(sesion:unknown,ahora=Date.now()):sesion is Sesion{if(!sesion||typeof sesion!=='object')return false;const s=sesion as Partial<Sesion>;return typeof s.id==='number'&&typeof s.usuario==='string'&&typeof s.nombre==='string'&&['admin','user'].includes(s.rol??'')&&typeof s.expira==='number'&&Number.isFinite(s.expira)&&s.expira>ahora;}
export function puedeAdministrar(s:Sesion|null){return validarSesion(s)&&s.rol==='admin'}
export function puedeComprar(s:Sesion|null){return validarSesion(s)&&s.rol==='user'}
