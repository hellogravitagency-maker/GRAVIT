import type {
  AdminProfile,
  AuditLogRecord,
  CertificateTemplateRecord,
  CourseRecord,
  IssuedCertificateRecord,
  PublicVerifyResponse,
  StudentRecord,
  TemplateFieldConfig,
  VerificationLogRecord,
} from './certificateTypes';

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    ...init,
  });

  const contentType = res.headers.get('Content-Type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;
  if (!res.ok) {
    const message =
      (data && typeof data === 'object' && 'error' in data && String(data.error)) ||
      `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export const adminApi = {
  // Auth
  authStatus: () =>
    apiFetch<{ authenticated: boolean; needsSetup: boolean; admin: AdminProfile | null }>(
      '/api/admin/auth/status'
    ),

  setupAdmin: (payload: { name: string; email: string; password: string }) =>
    apiFetch<{ admin: AdminProfile }>('/api/admin/auth/setup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    apiFetch<{ admin: AdminProfile }>('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  logout: () =>
    apiFetch<{ ok: boolean }>('/api/admin/auth/logout', {
      method: 'POST',
    }),

  listAdmins: () => apiFetch<{ admins: AdminProfile[] }>('/api/admin/auth/users'),

  createAdmin: (payload: {
    name: string;
    email: string;
    password: string;
    role: 'super_admin' | 'admin' | 'issuer';
  }) =>
    apiFetch<AdminProfile>('/api/admin/auth/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  // Stats
  getStats: () =>
    apiFetch<{
      stats: {
        totalCertificates: number;
        activeCertificates: number;
        revokedCertificates: number;
        totalStudents: number;
        totalTemplates: number;
        totalCourses: number;
        totalVerifications: number;
      };
      recentCertificates: IssuedCertificateRecord[];
      recentStudents: StudentRecord[];
      recentVerifications: VerificationLogRecord[];
      courseBreakdown: Array<{
        id: string;
        course_name: string;
        course_code: string;
        certificate_count: number;
      }>;
    }>('/api/admin/stats'),

  // Templates
  listTemplates: () =>
    apiFetch<{ templates: CertificateTemplateRecord[] }>('/api/admin/templates'),

  uploadTemplateFile: async (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return apiFetch<{ key: string; url: string; file_type: 'png' | 'jpg' | 'pdf' | 'svg' }>(
      '/api/admin/templates/upload',
      {
        method: 'POST',
        body: form,
      }
    );
  },

  createTemplate: (payload: {
    template_name: string;
    course_id?: string | null;
    file_type: 'svg' | 'png' | 'jpg' | 'pdf';
    template_file_key?: string | null;
    template_file_url: string;
    canvas_width: number;
    canvas_height: number;
    field_configuration: TemplateFieldConfig[];
    id_prefix: string;
    status?: 'active' | 'inactive';
  }) =>
    apiFetch<{ template: CertificateTemplateRecord }>('/api/admin/templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  updateTemplate: (
    id: string,
    payload: Partial<{
      template_name: string;
      course_id: string | null;
      file_type: 'svg' | 'png' | 'jpg' | 'pdf';
      template_file_key: string | null;
      template_file_url: string;
      canvas_width: number;
      canvas_height: number;
      field_configuration: TemplateFieldConfig[];
      id_prefix: string;
      status: 'active' | 'inactive';
    }>
  ) =>
    apiFetch<{ template: CertificateTemplateRecord }>(`/api/admin/templates/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  deleteTemplate: (id: string) =>
    apiFetch<{ deleted?: boolean; deactivated?: boolean }>(`/api/admin/templates/${id}`, {
      method: 'DELETE',
    }),

  // Courses
  listCourses: () => apiFetch<{ courses: CourseRecord[] }>('/api/admin/courses'),

  createCourse: (payload: {
    course_code: string;
    course_name: string;
    description: string;
    duration: string;
    template_id?: string | null;
    status?: 'active' | 'inactive';
  }) =>
    apiFetch<{ course: CourseRecord }>('/api/admin/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  updateCourse: (
    id: string,
    payload: Partial<{
      course_code: string;
      course_name: string;
      description: string;
      duration: string;
      template_id: string | null;
      status: 'active' | 'inactive';
    }>
  ) =>
    apiFetch<{ course: CourseRecord }>(`/api/admin/courses/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  deleteCourse: (id: string) =>
    apiFetch<{ deleted?: boolean; deactivated?: boolean }>(`/api/admin/courses/${id}`, {
      method: 'DELETE',
    }),

  // Students
  listStudents: (params?: { q?: string; course_id?: string; page?: number; limit?: number }) => {
    const qs = new URLSearchParams();
    if (params?.q) qs.set('q', params.q);
    if (params?.course_id) qs.set('course_id', params.course_id);
    if (params?.page) qs.set('page', String(params.page));
    if (params?.limit) qs.set('limit', String(params.limit));
    return apiFetch<{
      students: StudentRecord[];
      pagination: { page: number; limit: number; total: number };
    }>(`/api/admin/students?${qs.toString()}`);
  },

  getStudentProfile: (id: string) =>
    apiFetch<{ student: StudentRecord; certificates: IssuedCertificateRecord[] }>(
      `/api/admin/students/${id}`
    ),

  createStudent: (payload: {
    full_name: string;
    roll_number: string;
    email: string;
    phone?: string | null;
    institution?: string | null;
    enrolled_course_id?: string | null;
    start_date?: string | null;
    end_date?: string | null;
  }) =>
    apiFetch<{ student: StudentRecord }>('/api/admin/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  updateStudent: (
    id: string,
    payload: Partial<{
      full_name: string;
      roll_number: string;
      email: string;
      phone: string | null;
      institution: string | null;
      enrolled_course_id: string | null;
      start_date: string | null;
      end_date: string | null;
    }>
  ) =>
    apiFetch<{ student: StudentRecord }>(`/api/admin/students/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  importStudents: (payload: {
    default_course_id?: string | null;
    rows: Array<{
      full_name: string;
      roll_number: string;
      email: string;
      phone?: string | null;
      institution?: string | null;
      enrolled_course_id?: string | null;
      start_date?: string | null;
      end_date?: string | null;
    }>;
  }) =>
    apiFetch<{
      imported: number;
      skipped: number;
      duplicates: string[];
      createdIds: string[];
    }>('/api/admin/students/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),

  // Certificates
  getNextCertificateId: (prefix = 'GRV-INT') =>
    apiFetch<{ certificate_id: string; verify_url: string }>(
      `/api/admin/certificates/next-id?prefix=${encodeURIComponent(prefix)}`
    ),

  listCertificates: (params?: {
    q?: string;
    course_id?: string;
    status?: string;
    design?: 'track' | 'msme' | '';
    issue_date?: string;
    page?: number;
    limit?: number;
  }) => {
    const qs = new URLSearchParams();
    if (params?.q) qs.set('q', params.q);
    if (params?.course_id) qs.set('course_id', params.course_id);
    if (params?.status) qs.set('status', params.status);
    if (params?.design) qs.set('design', params.design);
    if (params?.issue_date) qs.set('issue_date', params.issue_date);
    if (params?.page) qs.set('page', String(params.page));
    if (params?.limit) qs.set('limit', String(params.limit));
    return apiFetch<{
      certificates: IssuedCertificateRecord[];
      pagination: { page: number; limit: number; total: number };
      designCounts?: { all: number; track: number; msme: number };
    }>(`/api/admin/certificates?${qs.toString()}`);
  },

  issueCertificate: async (
    meta: {
      certificate_id: string;
      student_id?: string | null;
      course_id?: string | null;
      template_id: string;
      student_name: string;
      roll_number: string;
      institution: string;
      course_name: string;
      grade: string;
      start_date: string;
      end_date: string;
      issue_date: string;
      show_roll_number?: boolean;
      show_grade?: boolean;
      custom_values?: Record<string, string>;
      allow_duplicate?: boolean;
      reissued_from_id?: string | null;
    },
    pdfBlob: Blob,
    qrBlob: Blob,
    pngBlob?: Blob
  ) => {
    const form = new FormData();
    form.append('meta', JSON.stringify(meta));
    form.append('pdf', new File([pdfBlob], `${meta.certificate_id}.pdf`, { type: 'application/pdf' }));
    form.append('qr', new File([qrBlob], `${meta.certificate_id}-qr.png`, { type: 'image/png' }));
    if (pngBlob) {
      form.append('png', new File([pngBlob], `${meta.certificate_id}.png`, { type: 'image/png' }));
    }
    return apiFetch<{ certificate: IssuedCertificateRecord }>('/api/admin/certificates', {
      method: 'POST',
      body: form,
    });
  },

  revokeCertificate: (id: string, reason: string) =>
    apiFetch<{ status: string; reason: string }>(`/api/admin/certificates/${id}/revoke`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    }),

  restoreCertificate: (id: string) =>
    apiFetch<{ status: string }>(`/api/admin/certificates/${id}/restore`, {
      method: 'POST',
    }),

  getLogs: (type: 'all' | 'verification' | 'audit' = 'all') =>
    apiFetch<{
      verification_logs: VerificationLogRecord[];
      audit_logs: AuditLogRecord[];
    }>(`/api/admin/logs?type=${type}`),
};

export async function verifyPublicCertificate(certificateId: string, source: 'web' | 'qr' = 'web') {
  return apiFetch<PublicVerifyResponse>(
    `/api/verify/${encodeURIComponent(certificateId.trim().toUpperCase())}?source=${source}`
  );
}
