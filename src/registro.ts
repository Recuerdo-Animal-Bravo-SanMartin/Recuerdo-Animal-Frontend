export function validarRegistro(nombre: string, usuario: string, clave: string, confirmar: string): string {
  if (nombre.trim().length < 2 || nombre.trim().length > 100) return 'Ingresa un nombre de 2 a 100 caracteres.';
  if (!/^[a-zA-Z0-9._-]{4,60}$/.test(usuario.trim())) return 'Usuario: 4 a 60 letras, números, puntos, guiones o guiones bajos.';
  if (clave.trim().length === 0 || clave.length < 8 || new TextEncoder().encode(clave).length > 72) return 'Contraseña: mínimo 8 caracteres y máximo 72 bytes.';
  if (clave !== confirmar) return 'Las contraseñas no coinciden.';
  return '';
}
