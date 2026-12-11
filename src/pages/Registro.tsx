import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { validarRegistro } from '../registro';

export default function Registro() {
  const { sesion } = useAuth();
  const [nombre, setNombre] = useState('');
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [error, setError] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [creado, setCreado] = useState(false);
  if (sesion) return <Navigate to={sesion.rol === 'admin' ? '/admin' : '/planes'} replace />;
  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (ocupado) return;
    const mensaje = validarRegistro(nombre, usuario, clave, confirmar);
    setError(mensaje);
    if (mensaje) return;
    setOcupado(true);
    try {
      const r = await fetch('/api/auth/register', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({nombre:nombre.trim(),usuario:usuario.trim(),clave})});
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        setError(d.message || (r.status === 429 ? 'Demasiados intentos. Intenta más tarde.' : 'No se pudo crear la cuenta.'));
        return;
      }
      setClave(''); setConfirmar(''); setCreado(true);
    } catch { setError('No se pudo conectar al servidor.'); }
    finally { setOcupado(false); }
  }
  if (creado) return <section><h1>Cuenta creada</h1><p role="status">Ya puedes iniciar sesión con tu nueva cuenta.</p><Link className="btn btn-primary" to="/login">Iniciar sesión</Link></section>;
  return <section><h1>Crear cuenta</h1><form className="card card-body" onSubmit={enviar}>
    <label className="form-label">Nombre completo<input className="form-control" autoComplete="name" required maxLength={100} value={nombre} onChange={e=>setNombre(e.target.value)}/></label>
    <label className="form-label">Usuario<input className="form-control" autoComplete="username" required maxLength={60} value={usuario} onChange={e=>setUsuario(e.target.value)}/></label>
    <label className="form-label">Contraseña<input className="form-control" type="password" autoComplete="new-password" required minLength={8} maxLength={72} value={clave} onChange={e=>setClave(e.target.value)}/></label>
    <label className="form-label">Confirmar contraseña<input className="form-control" type="password" autoComplete="new-password" required value={confirmar} onChange={e=>setConfirmar(e.target.value)}/></label>
    <button className="btn btn-primary" disabled={ocupado}>{ocupado?'Creando cuenta…':'Crear cuenta'}</button>
    {error && <p className="alert alert-danger mt-3" role="alert">{error}</p>}
    <p className="small mt-3">¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link></p>
  </form></section>;
}
