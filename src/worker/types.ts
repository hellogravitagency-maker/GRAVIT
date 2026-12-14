export type WorkerEnv = Cloudflare.Env & {
  ADMIN_SESSION_SECRET?: string;
  ADMIN_BOOTSTRAP_NAME?: string;
  ADMIN_BOOTSTRAP_EMAIL?: string;
  ADMIN_BOOTSTRAP_PASSWORD?: string;
};

export type AdminRole = 'super_admin' | 'admin' | 'issuer';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active: number;
  created_at: string;
}

export interface HonoAppEnv {
  Bindings: WorkerEnv;
  Variables: {
    admin: AdminUser;
  };
}
