import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Sesion } from '../auth';
import { leerAcceso, guardarAcceso, renovar, apiFetch } from '../api';
type AuthContexto={sesion:Sesion|null;entrar:(usuario:string,clave:string)=>Promise<string>;salir:()=>void};
const Contexto=createContext<AuthContexto|null>(null);
export function AuthProveedor({children}:{children:ReactNode}){const [sesion,setSesion]=useState<Sesion|null>(null);const [listo,setListo]=useState(false);
useEffect(()=>{const sync=()=>setSesion(leerAcceso()?.sesion??null);window.addEventListener('ra-auth',sync);void(async()=>{try{if(leerAcceso()){const r=await apiFetch('/api/auth/me');if(r.ok)setSesion(await r.json());else guardarAcceso(null)}}catch{guardarAcceso(null)}finally{setListo(true)}})();const timer=window.setInterval(()=>{const a=leerAcceso();if(a&&a.sesion.expira<Date.now()+60000)void renovar()},15000);return()=>{window.removeEventListener('ra-auth',sync);clearInterval(timer)}},[]);
async function entrar(usuario:string,clave:string){try{const r=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({usuario,clave})});if(!r.ok){const d=await r.json().catch(()=>({}));return d.message||'No se pudo iniciar sesión';}guardarAcceso(await r.json());return ''}catch{return 'No se pudo conectar al servidor'}}
function salir(){const a=leerAcceso();guardarAcceso(null);sessionStorage.removeItem('ra_ultimo_pedido_v13');if(a)void fetch('/api/auth/logout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:a.refreshToken})}).catch(()=>{});}
return <Contexto.Provider value={{sesion,entrar,salir}}>{listo?children:<p>Verificando sesión…</p>}</Contexto.Provider>}
export function useAuth(){const c=useContext(Contexto);if(!c)throw Error('AuthProveedor no encontrado');return c;}
