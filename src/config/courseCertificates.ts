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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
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
    duration: '6 Months · 26 Weeks',
    templateId: 'tpl_digital_marketing',
    templateName: 'Digital Marketing Certificate',
    idPrefix: 'GRV-MKT',
    iconUrl: '/assets/certificates/digital-marketing.png',
    templateFileUrl: '/templates/digital-marketing.svg',
    completionStatement:
      'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across technical SEO, campaign attribution, and growth optimization.',
  },
];

function buildAffiliationLogoFields(
  placement: 'header' | 'track-header' | 'footer'
): TemplateFieldConfig[] {
  const layout =
    placement === 'header'
      ? {
          msme: { x: 868, y: 76, width: 112, height: 106 },
          aicte: { x: 1016, y: 76, width: 109, height: 109 },
        }
      : placement === 'track-header'
        ? {
            msme: { x: 816, y: 84, width: 88, height: 83 },
            aicte: { x: 920, y: 82, width: 86, height: 86 },
          }
        : {
            msme: { x: 653, y: 716, width: 96, height: 90 },
            aicte: { x: 773, y: 714, width: 94, height: 94 },
          };

  return [
    {
      id: 'f_msme_logo',
      key: 'msme_logo',
      label: 'MSME Logo',
      type: 'image',
      x: layout.msme.x,
      y: layout.msme.y,
      width: layout.msme.width,
      height: layout.msme.height,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#111111',
      align: 'center',
      rotation: 0,
      imageUrl: '/assets/certificates/msme-logo.png',
      opacity: 1,
      visible: true,
    },
    {
      id: 'f_aicte_logo',
      key: 'aicte_logo',
      label: 'AICTE Logo',
      type: 'image',
      x: layout.aicte.x,
      y: layout.aicte.y,
      width: layout.aicte.width,
      height: layout.aicte.height,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#111111',
      align: 'center',
      rotation: 0,
      imageUrl: '/assets/certificates/aicte-logo.png',
      opacity: 1,
      visible: true,
    },
  ];
}

function buildCourseBodyAndFooterFields({
  completionStatement,
  affiliationPlacement,
}: {
  completionStatement: string;
  affiliationPlacement: 'header' | 'track-header' | 'footer';
}): TemplateFieldConfig[] {
  const footerAffiliations =
    affiliationPlacement === 'footer' ? buildAffiliationLogoFields('footer') : [];

  return [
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
      y: 296,
      width: 650,
      fontFamily: 'Instrument Serif',
      fontSize: 64,
      fontWeight: '400',
      fontStyle: 'italic',
      color: '#111111',
      align: 'left',
      rotation: 0,
      underline: true,
      underlineWidth: 564,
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
      y: 394,
      width: 670,
      fontFamily: 'Inter',
      fontSize: 19,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#111111',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'College: {{institution}}',
      visible: true,
    },
    {
      id: 'f_roll',
      key: 'roll_number',
      label: 'Roll Number',
      type: 'text',
      x: 468,
      y: 426,
      width: 600,
      fontFamily: 'Inter',
      fontSize: 17,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#27272A',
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
      y: 480,
      width: 590,
      height: 128,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: completionStatement,
      visible: true,
    },
    {
      id: 'f_dur',
      key: 'duration_grade',
      label: 'Duration & Grade',
      type: 'text',
      x: 468,
      y: 632,
      width: 660,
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
      y: 682,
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
      id: 'f_qr',
      key: 'qr_code',
      label: 'Verification QR Code',
      type: 'qr',
      x: 468,
      y: 706,
      width: 96,
      height: 96,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#52525B',
      align: 'center',
      rotation: 0,
      qrBorder: false,
      templateText: 'Scan to Verify',
      visible: true,
    },
    {
      id: 'f_cid',
      key: 'certificate_id',
      label: 'Certificate ID',
      type: 'text',
      x: 468,
      y: 842,
      width: 420,
      fontFamily: 'Inter',
      fontSize: 15,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      uppercase: false,
      templateText: 'Unique ID: {{certificate_id}}',
      visible: true,
    },
    ...footerAffiliations,
    {
      id: 'f_stamp',
      key: 'official_stamp',
      label: 'GRAVIT Official Seal',
      type: 'image',
      x: 974,
      y: 702,
      width: 132,
      height: 132,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'center',
      rotation: 0,
      imageUrl: '/assets/certificates/gravit-stamp.png',
      opacity: 0.95,
      visible: true,
    },
    {
      id: 'f_signature',
      key: 'founder_signature',
      label: 'Founder Signature',
      type: 'image',
      x: 938,
      y: 692,
      width: 204,
      height: 152,
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#0A24C8',
      align: 'center',
      rotation: 0,
      imageUrl: '/assets/certificates/founder-signature.png',
      opacity: 1,
      visible: true,
    },
    {
      id: 'f_founder_label',
      key: 'signatory_title',
      label: 'Signatory Label',
      type: 'text',
      x: 952,
      y: 842,
      width: 176,
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '700',
      fontStyle: 'normal',
      color: '#111111',
      align: 'center',
      rotation: 0,
      uppercase: true,
      templateText: 'FOUNDER OF GRAVIT',
      visible: true,
    },
  ];
}

export function buildCourseTemplateFields(
  spec: Pick<CourseCertificateSpec, 'completionStatement'>,
  options?: { affiliationPlacement?: 'track-header' | 'footer' }
): TemplateFieldConfig[] {
  const affiliationPlacement = options?.affiliationPlacement ?? 'track-header';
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
    ...(affiliationPlacement === 'track-header'
      ? buildAffiliationLogoFields('track-header')
      : []),
    ...buildCourseBodyAndFooterFields({
      completionStatement: spec.completionStatement,
      affiliationPlacement,
    }),
  ];
}

export const MSME_AICTE_TEMPLATE_ID = 'tpl_gravit_msme_aicte';

export function buildMsmeAicteTemplateFields(
  completionStatement = 'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across design systems, user flows, and accessible interface engineering.'
): TemplateFieldConfig[] {
  return [
    {
      id: 'f_side_kicker',
      key: 'sidebar_kicker',
      label: 'Sidebar Kicker',
      type: 'text',
      x: 92,
      y: 812,
      width: 380,
      fontFamily: 'Inter',
      fontSize: 34,
      fontWeight: '300',
      fontStyle: 'normal',
      color: '#F4F4F5',
      align: 'left',
      rotation: -90,
      letterSpacing: 2.4,
      uppercase: true,
      templateText: 'CERTIFICATE',
      visible: true,
    },
    {
      id: 'f_side_title',
      key: 'sidebar_title',
      label: 'Sidebar Main Title',
      type: 'text',
      x: 138,
      y: 812,
      width: 460,
      fontFamily: 'Inter',
      fontSize: 50,
      fontWeight: '700',
      fontStyle: 'normal',
      color: '#FFFFFF',
      align: 'left',
      rotation: -90,
      letterSpacing: 1.4,
      uppercase: true,
      templateText: 'OF INTERNSHIP',
      visible: true,
    },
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
      id: 'f_brand_logo',
      key: 'brand_logo',
      label: 'GRAVIT Wordmark Logo',
      type: 'image',
      x: 468,
      y: 100,
      width: 222,
      height: 32,
      fontFamily: 'Inter',
      fontSize: 14,
      fontWeight: '400',
      fontStyle: 'normal',
      color: '#111111',
      align: 'left',
      rotation: 0,
      imageUrl: '/assets/certificates/gravit-wordmark-dark.png',
      opacity: 1,
      visible: true,
    },
    {
      id: 'f_cert_subtitle',
      key: 'certificate_subtitle',
      label: 'Certificate Header Title',
      type: 'text',
      x: 468,
      y: 148,
      width: 460,
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#18181B',
      align: 'left',
      rotation: 0,
      letterSpacing: 0.7,
      uppercase: true,
      templateText: 'INTERNSHIP COMPLETION CERTIFICATE',
      visible: true,
    },
    ...buildAffiliationLogoFields('header'),
    ...buildCourseBodyAndFooterFields({
      completionStatement,
      affiliationPlacement: 'header',
    }),
  ];
}

export function buildEditorialTemplateFields(): TemplateFieldConfig[] {
  return buildCourseTemplateFields(
    {
      completionStatement:
        'For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{student_name}} demonstrated exceptional skill, dedication, and technical competence across both frontend and backend technologies.',
    },
    { affiliationPlacement: 'footer' }
  );
}

export type CertificateDesignEdition = 'track' | 'msme' | 'other';

export function classifyCertificateDesign(query: {
  templateId?: string | null;
  templateFileUrl?: string | null;
}): CertificateDesignEdition {
  const id = (query.templateId || '').trim();
  const cleanUrl = (query.templateFileUrl || '').trim().toLowerCase().split('?')[0];
  if (id === MSME_AICTE_TEMPLATE_ID || cleanUrl.includes('gravit-msme-aicte')) {
    return 'msme';
  }
  if (
    COURSE_CERTIFICATE_SPECS.some(
      (s) => s.templateId === id || (cleanUrl && s.templateFileUrl.toLowerCase() === cleanUrl)
    )
  ) {
    return 'track';
  }
  return 'other';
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
