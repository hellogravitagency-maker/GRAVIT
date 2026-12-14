import type { TemplateFieldConfig } from '../lib/certificateTypes';

export interface CourseCertificateSpec {
  slug: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  shortLabel: string;
  duration: string;
  templateId: string;
  templateName: string;
  idPrefix: string;
  iconUrl: string;
  templateFileUrl: string;
  completionStatement: string;
}

export const COURSE_CERTIFICATE_SPECS: CourseCertificateSpec[] = [
  {
    slug: 'python-development',
    courseId: 'crs_python_development',
    courseCode: 'GRV-TRK-01',
    courseName: 'Python Development',
    shortLabel: 'Python',
    duration: '6 Weeks',
    templateId: 'tpl_python_development',
    templateName: 'Python Development Certificate',
    idPrefix: 'GRV-PYT',
    iconUrl: '/assets/certificates/python-development.png',
    templateFileUrl: '/templates/python-development.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across Python services, APIs, and backend automation.',
  },
  {
    slug: 'java-development',
    courseId: 'crs_java_development',
    courseCode: 'GRV-TRK-02',
    courseName: 'Java Development',
    shortLabel: 'Java',
    duration: '6 Weeks',
    templateId: 'tpl_java_development',
    templateName: 'Java Development Certificate',
    idPrefix: 'GRV-JAV',
    iconUrl: '/assets/certificates/java-development.png',
    templateFileUrl: '/templates/java-development.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across enterprise Java, Spring Boot, and backend engineering.',
  },
  {
    slug: 'full-stack-development',
    courseId: 'crs_full_stack_development',
    courseCode: 'GRV-TRK-03',
    courseName: 'Full Stack Development',
    shortLabel: 'Full Stack',
    duration: '8 Weeks',
    templateId: 'tpl_full_stack_development',
    templateName: 'Full Stack Development Certificate',
    idPrefix: 'GRV-FSD',
    iconUrl: '/assets/certificates/full-stack-development.png',
    templateFileUrl: '/templates/full-stack-development.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across both frontend and backend technologies.',
  },
  {
    slug: 'frontend-development',
    courseId: 'crs_frontend_development',
    courseCode: 'GRV-TRK-04',
    courseName: 'Frontend Development',
    shortLabel: 'Frontend',
    duration: '4 Weeks',
    templateId: 'tpl_frontend_development',
    templateName: 'Frontend Development Certificate',
    idPrefix: 'GRV-FED',
    iconUrl: '/assets/certificates/frontend-development.png',
    templateFileUrl: '/templates/frontend-development.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across modern UI engineering, React, and responsive web interfaces.',
  },
  {
    slug: 'backend-development',
    courseId: 'crs_backend_development',
    courseCode: 'GRV-TRK-05',
    courseName: 'Backend Development',
    shortLabel: 'Backend',
    duration: '6 Weeks',
    templateId: 'tpl_backend_development',
    templateName: 'Backend Development Certificate',
    idPrefix: 'GRV-BED',
    iconUrl: '/assets/certificates/backend-development.png',
    templateFileUrl: '/templates/backend-development.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across scalable APIs, relational databases, and server architecture.',
  },
  {
    slug: 'ai-machine-learning',
    courseId: 'crs_ai_machine_learning',
    courseCode: 'GRV-TRK-06',
    courseName: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    duration: '6 Weeks',
    templateId: 'tpl_ai_machine_learning',
    templateName: 'AI & Machine Learning Certificate',
    idPrefix: 'GRV-AIM',
    iconUrl: '/assets/certificates/ai-machine-learning.png',
    templateFileUrl: '/templates/ai-machine-learning.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across predictive modeling, feature pipelines, and applied machine learning.',
  },
  {
    slug: 'gen-ai-agents',
    courseId: 'crs_gen_ai_agents',
    courseCode: 'GRV-TRK-07',
    courseName: 'Gen AI & AI Agents',
    shortLabel: 'Gen AI',
    duration: '6 Weeks',
    templateId: 'tpl_gen_ai_agents',
    templateName: 'Gen AI & AI Agents Certificate',
    idPrefix: 'GRV-GAI',
    iconUrl: '/assets/certificates/gen-ai-agents.png',
    templateFileUrl: '/templates/gen-ai-agents.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across autonomous agent workflows, RAG retrieval, and generative AI systems.',
  },
  {
    slug: 'data-science-analytics',
    courseId: 'crs_data_science_analytics',
    courseCode: 'GRV-TRK-08',
    courseName: 'Data Science & Analytics',
    shortLabel: 'Data Science',
    duration: '6 Weeks',
    templateId: 'tpl_data_science_analytics',
    templateName: 'Data Science & Analytics Certificate',
    idPrefix: 'GRV-DSA',
    iconUrl: '/assets/certificates/data-science-analytics.png',
    templateFileUrl: '/templates/data-science-analytics.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across analytical modeling, data pipelines, and actionable insights.',
  },
  {
    slug: 'ui-ux-design',
    courseId: 'crs_ui_ux_design',
    courseCode: 'GRV-TRK-09',
    courseName: 'UI/UX Design',
    shortLabel: 'UI/UX',
    duration: '4 Weeks',
    templateId: 'tpl_ui_ux_design',
    templateName: 'UI/UX Design Certificate',
    idPrefix: 'GRV-UXD',
    iconUrl: '/assets/certificates/ui-ux-design.png',
    templateFileUrl: '/templates/ui-ux-design.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across design systems, user flows, and accessible interface engineering.',
  },
  {
    slug: 'cybersecurity',
    courseId: 'crs_cybersecurity',
    courseCode: 'GRV-TRK-10',
    courseName: 'Cybersecurity',
    shortLabel: 'Security',
    duration: '6 Weeks',
    templateId: 'tpl_cybersecurity',
    templateName: 'Cybersecurity Certificate',
    idPrefix: 'GRV-SEC',
    iconUrl: '/assets/certificates/cybersecurity.png',
    templateFileUrl: '/templates/cybersecurity.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across threat modeling, application hardening, and security auditing.',
  },
  {
    slug: 'cloud-devops',
    courseId: 'crs_cloud_devops',
    courseCode: 'GRV-TRK-11',
    courseName: 'Cloud & DevOps',
    shortLabel: 'Cloud & DevOps',
    duration: '6 Weeks',
    templateId: 'tpl_cloud_devops',
    templateName: 'Cloud & DevOps Certificate',
    idPrefix: 'GRV-CLD',
    iconUrl: '/assets/certificates/cloud-devops.png',
    templateFileUrl: '/templates/cloud-devops.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across cloud infrastructure, CI/CD automation, and edge deployment.',
  },
  {
    slug: 'digital-marketing',
    courseId: 'crs_digital_marketing',
    courseCode: 'GRV-TRK-12',
    courseName: 'Digital Marketing',
    shortLabel: 'Marketing',
    duration: '4 Weeks',
    templateId: 'tpl_digital_marketing',
    templateName: 'Digital Marketing Certificate',
    idPrefix: 'GRV-MKT',
    iconUrl: '/assets/certificates/digital-marketing.png',
    templateFileUrl: '/templates/digital-marketing.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across technical SEO, campaign attribution, and growth optimization.',
  },
];

export function buildCourseTemplateFields(
  spec: Pick<CourseCertificateSpec, 'completionStatement'>
): TemplateFieldConfig[] {
  return [
    {
      id: 'f_vcourse',
      key: 'course_name',
      label: 'Sidebar Vertical Course',
      type: 'text',
      x: 214,
      y: 812,
      width: 420,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#E4E4E7',
      align: 'left',
      rotation: -90,
      uppercase: true,
      templateText: '{{course_name}}',
      visible: true,
    },
    {
      id: 'f_intro',
      key: 'custom_intro',
      label: 'Presentation Lead',
      type: 'text',
      x: 468,
      y: 252,
      width: 425,
      fontFamily: 'Inter',
      fontSize: 19,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'This certificate is proudly presented to',
      visible: true,
    },
    {
      id: 'f_name',
      key: 'student_name',
      label: 'Student Name',
      type: 'text',
      x: 468,
      y: 298,
      width: 650,
      fontFamily: 'Instrument Serif',
      fontSize: 64,
      fontWeight: '400',
      fontStyle: 'italic',
      color: '#111111',
      align: 'left',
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
      x: 468,
      y: 398,
      width: 640,
      fontFamily: 'Inter',
      fontSize: 20,
      fontWeight: '700',
      fontStyle: 'normal',
      color: '#111111',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: '{{institution}}',
      visible: true,
    },
    {
      id: 'f_roll',
      key: 'roll_number',
      label: 'Roll Number',
      type: 'text',
      x: 468,
      y: 444,
      width: 580,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '700',
      fontStyle: 'normal',
      color: '#111111',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'Roll No: {{roll_number}}',
      visible: true,
    },
    {
      id: 'f_body',
      key: 'body_text',
      label: 'Completion Statement',
      type: 'multiline',
      x: 468,
      y: 500,
      width: 610,
      height: 124,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: spec.completionStatement,
      visible: true,
    },
    {
      id: 'f_dur',
      key: 'duration_grade',
      label: 'Duration & Grade',
      type: 'text',
      x: 468,
      y: 644,
      width: 650,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '700',
      fontStyle: 'normal',
      color: '#111111',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}',
      visible: true,
    },
    {
      id: 'f_issue',
      key: 'issue_date',
      label: 'Issue Date',
      type: 'text',
      x: 468,
      y: 766,
      width: 480,
      fontFamily: 'Inter',
      fontSize: 13,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#71717A',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'Issued on {{issue_date}}',
      visible: false,
    },
    {
      id: 'f_cid',
      key: 'certificate_id',
      label: 'Certificate ID',
      type: 'text',
      x: 468,
      y: 806,
      width: 500,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'Unique ID: {{certificate_id}}',
      visible: true,
    },
    {
      id: 'f_qr',
      key: 'qr_code',
      label: 'Verification QR Code',
      type: 'qr',
      x: 1004,
      y: 716,
      width: 124,
      height: 124,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#52525B',
      align: 'center',
      rotation: 0,
      uppercase: false,
      templateText: 'Scan to Verify',
      visible: true,
    },
  ];
}

export function buildEditorialTemplateFields(): TemplateFieldConfig[] {
  return buildCourseTemplateFields({
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across both frontend and backend technologies.',
  });
}

export function findCourseCertificateSpec(query: {
  templateId?: string | null;
  courseName?: string | null;
}): CourseCertificateSpec | undefined {
  if (query.templateId) {
    const byTpl = COURSE_CERTIFICATE_SPECS.find((s) => s.templateId === query.templateId);
    if (byTpl) return byTpl;
  }
  if (query.courseName) {
    const clean = query.courseName.trim().toLowerCase();
    return COURSE_CERTIFICATE_SPECS.find(
      (s) =>
        s.courseName.toLowerCase() === clean ||
        s.shortLabel.toLowerCase() === clean ||
        s.slug === clean
    );
  }
  return undefined;
}
