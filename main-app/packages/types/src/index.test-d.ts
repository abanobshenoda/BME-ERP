import { expectTypeOf } from 'vitest';
import type { Branch, Permission, Role, UUID, User } from './index.js';

expectTypeOf<User['id']>().toEqualTypeOf<UUID>();
expectTypeOf<User['roles']>().toEqualTypeOf<Role[]>();
expectTypeOf<Role['permissions']>().toEqualTypeOf<Permission[]>();
expectTypeOf<User['branches']>().toEqualTypeOf<Branch[]>();
expectTypeOf<User['createdAt']>().toEqualTypeOf<Date>();
