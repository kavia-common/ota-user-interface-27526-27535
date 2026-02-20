/**
 * Shared user-related types used across services and components.
 *
 * Note: This file is intentionally framework-agnostic (plain TS interfaces)
 * so it can be imported anywhere without circular deps.
 */

/**
 * A normalized "National Company"/Tenant-like entity used by the UI.
 * The UserService normalizes various tenant API shapes into this interface.
 */
export interface Natco {
  /** Unique identifier as string (derived from tenantId/id). */
  id: string;

  /** Display name for UI purposes. */
  name: string;

  /** Original raw API payload (kept for debugging/extended use). */
  raw?: unknown;
}

/**
 * A normalized role entity used by the UI.
 * The UserService normalizes role/user-role API shapes into this interface.
 */
export interface Role {
  /** Numeric role id (derived from userRoleId/roleId/id). */
  userRoleId: number;

  /** Display name (derived from userRoleName/roleName/name). */
  userRoleName: string;
}
