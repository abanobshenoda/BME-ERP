declare const uuidBrand: unique symbol;

export type UUID = string & { readonly [uuidBrand]: true };

export interface AuditedEntity {
  id: UUID;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  createdById: UUID | null;
  updatedById: UUID | null;
  version: number;
}

export interface Permission extends AuditedEntity {
  code: string;
  module: string;
  resource: string;
  action: string;
  description: string | null;
}

export interface Role extends AuditedEntity {
  code: string;
  name: string;
  description: string | null;
  isSystem: boolean;
  permissions: Permission[];
}

export interface Branch extends AuditedEntity {
  code: string;
  name: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface User extends AuditedEntity {
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  roles: Role[];
  branches: Branch[];
}
