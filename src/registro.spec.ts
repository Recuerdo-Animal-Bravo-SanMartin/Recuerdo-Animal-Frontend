import { validarRegistro } from './registro';
describe('Registro de clientes', () => {
  it('acepta datos válidos', () => expect(validarRegistro('Ana Pérez','ana.perez','clave1234','clave1234')).toBe(''));
  it('rechaza usuario inválido', () => expect(validarRegistro('Ana Pérez','a b','clave1234','clave1234')).not.toBe(''));
  it('rechaza claves distintas', () => expect(validarRegistro('Ana Pérez','ana.perez','clave1234','clave1235')).not.toBe(''));
  it('rechaza claves de más de 72 bytes', () => expect(validarRegistro('Ana Pérez','ana.perez','é'.repeat(37),'é'.repeat(37))).not.toBe(''));
});
