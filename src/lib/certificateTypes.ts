export type AdminRole = 'super_admin' | 'admin' | 'issuer';

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active?: number;
  created_at?: string;
}

export type FieldFontFamily =
  | 'Inter'
  | 'Instrument Serif'
  | 'Space Mono'
  | 'Helvetica'
  | 'Times-Roman';

export interface TemplateFieldConfig {
  id: string;
  key: string;
  label: string;
  type: 'text' | 'multiline' | 'qr' | 'image';
  x: number;
  y: number;
  width: number;
  height?: number;
  fontFamily: FieldFontFamily;
  fontSize: number;
  fontWeight: '300' | '400' | '500' | '600' | '700';
  fontStyle: 'normal' | 'italic';
  color: string;
  align: 'left' | 'center' | 'right';
  rotation?: number;
  underline?: boolean;
  underlineWidth?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  templateText?: string;
  imageUrl?: string;
  opacity?: number;
  qrBorder?: boolean;
  visible: boolean;
}

export interface CertificateTemplateRecord {
  id: string;
  template_name: string;
  course_id: string | null;
  course_name?: string | null;
  file_type: 'svg' | 'png' | 'jpg' | 'pdf';
  template_file_key: string | null;
  template_file_url: string;
  canvas_width: number;
  canvas_height: number;
  field_configuration: string;
  id_prefix: string;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface CourseRecord {
  id: string;
  course_code: string;
  course_name: string;
  slug: string;
  description: string;
  duration: string;
  template_id: string | null;
  template_name?: string | null;
  certificate_count?: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface StudentRecord {
  id: string;
  full_name: string;
  roll_number: string;
  email: string;
  phone: string | null;
  institution: string | null;
  enrolled_course_id: string | null;
  enrolled_course_name?: string | null;
  start_date: string | null;
  end_date: string | null;
  certificate_count?: number;
  created_at: string;
  updated_at: string;
}

export interface IssuedCertificateRecord {
  id: string;
  certificate_id: string;
  student_id: string;
  course_id: string;
  template_id: string;
  student_name: string;
  roll_number: string;
  institution: string;
  course_name: string;
  template_name?: string | null;
  template_file_url?: string | null;
  grade: string;
  start_date: string;
  end_date: string;
  issue_date: string;
  pdf_key: string | null;
  pdf_url: string | null;
  qr_key: string | null;
  qr_url: string | null;
  show_roll_number: number;
  show_grade: number;
  custom_values_json: string;
  status: 'active' | 'revoked';
  reissued_from_id: string | null;
  revoked_reason: string | null;
  issued_by: string;
  issued_by_name?: string | null;
  created_at: string;
  updated_at: string;
}

export interface VerificationLogRecord {
  id: string;
  certificate_id: string;
  lookup_query: string;
  result_status: 'VERIFIED' | 'REVOKED' | 'NOT_FOUND';
  verification_source: string;
  user_agent: string | null;
  verified_at: string;
}

export interface AuditLogRecord {
  id: string;
  admin_id: string | null;
  admin_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string;
  metadata_json: string;
  created_at: string;
}

export interface PublicVerifyResponse {
  status: 'VERIFIED' | 'REVOKED' | 'NOT_FOUND';
  query: string;
  certificate?: {
    certificate_id: string;
    student_name: string;
    institution?: string;
    course_name: string;
    start_date?: string;
    end_date?: string;
    issue_date: string;
    issuing_organization: string;
    roll_number?: string;
    grade?: string;
    pdf_download_url?: string;
    pdf_view_url?: string;
    image_url?: string;
    png_download_url?: string;
  };
}

export interface CertificateRenderPayload {
  certificate_id: string;
  student_name: string;
  roll_number: string;
  institution: string;
  course_name: string;
  start_date: string;
  end_date: string;
  issue_date: string;
  grade: string;
  verify_url: string;
  custom_values?: Record<string, string>;
}

export function parseFieldConfiguration(raw: string): TemplateFieldConfig[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TemplateFieldConfig[]) : [];
  } catch {
    return [];
  }
}

export const DEFAULT_CUSTOM_TEMPLATE_FIELDS: TemplateFieldConfig[] = [
  {
    id: 'f_name',
    key: 'student_name',
    label: 'Student Name',
    type: 'text',
    x: 340,
    y: 330,
    width: 520,
    fontFamily: 'Instrument Serif',
    fontSize: 56,
    fontWeight: '400',
    fontStyle: 'italic',
    color: '#111111',
    align: 'center',
    rotation: 0,
    underline: true,
    uppercase: false,
    templateText: '{{student_name}}',
    visible: true,
  },
  {
    id: 'f_inst',
    key: 'institution',
    label: 'College / University',
    type: 'text',
    x: 340,
    y: 410,
    width: 580,
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '400',
    fontStyle: 'normal',
    color: '#111111',
    align: 'center',
    rotation: 0,
    templateText: 'College: {{institution}}',
    visible: true,
  },
  {
    id: 'f_roll',
    key: 'roll_number',
    label: 'Roll Number',
    type: 'text',
    x: 340,
    y: 444,
    width: 520,
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '400',
    fontStyle: 'normal',
    color: '#27272A',
    align: 'center',
    rotation: 0,
    templateText: 'Roll No: {{roll_number}}',
    visible: true,
  },
  {
    id: 'f_course',
    key: 'course_name',
    label: 'Course Name',
    type: 'text',
    x: 320,
    y: 494,
    width: 560,
    fontFamily: 'Inter',
    fontSize: 22,
    fontWeight: '700',
    fontStyle: 'normal',
    color: '#111111',
    align: 'center',
    rotation: 0,
    templateText: '{{course_name}}',
    visible: true,
  },
  {
    id: 'f_dur',
    key: 'duration_grade',
    label: 'Duration & Grade',
    type: 'text',
    x: 320,
    y: 545,
    width: 560,
    fontFamily: 'Inter',
    fontSize: 15,
    fontWeight: '500',
    fontStyle: 'normal',
    color: '#3F3F46',
    align: 'center',
    rotation: 0,
    templateText: 'Duration: {{start_date}} – {{end_date}} • Grade: {{grade}}',
    visible: true,
  },
  {
    id: 'f_issue',
    key: 'issue_date',
    label: 'Issue Date',
    type: 'text',
    x: 120,
    y: 742,
    width: 340,
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '500',
    fontStyle: 'normal',
    color: '#52525B',
    align: 'left',
    rotation: 0,
    templateText: 'Issued: {{issue_date}}',
    visible: true,
  },
  {
    id: 'f_cid',
    key: 'certificate_id',
    label: 'Certificate ID',
    type: 'text',
    x: 120,
    y: 774,
    width: 420,
    fontFamily: 'Space Mono',
    fontSize: 15,
    fontWeight: '400',
    fontStyle: 'normal',
    color: '#27272A',
    align: 'left',
    rotation: 0,
    templateText: 'Unique ID: {{certificate_id}}',
    visible: true,
  },
  {
    id: 'f_qr',
    key: 'qr_code',
    label: 'QR Code',
    type: 'qr',
    x: 960,
    y: 676,
    width: 128,
    height: 128,
    fontFamily: 'Inter',
    fontSize: 11,
    fontWeight: '500',
    fontStyle: 'normal',
    color: '#52525B',
    align: 'center',
    rotation: 0,
    templateText: 'Scan to Verify',
    visible: true,
  },
];
