import { SetMetadata } from '@nestjs/common';

// Opciones de roles que un usuario puede tener

export type UserRole = 'admin' | 'moderator' | 'user' | 'premium';

// Palabra clave para seguridad porque estamos manejando los permisos y roles de una aplicación
export const ROLES_KEY = 'roles';

// Aquí validamos que nuestro parámetro ROLES_KEY, que esta palabra clave si sea 'roles' por seguridad,
// Y como segundo parámetro pasamos los roles que tiene ese usuario
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
