-- Seed dedicated certificate templates and course entries for all 12 GRAVIT tracks

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_python_development',
  'Python Development Certificate',
  'crs_python_development',
  'svg',
  NULL,
  '/templates/python-development.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across Python services, APIs, and backend automation.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-PYT',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_java_development',
  'Java Development Certificate',
  'crs_java_development',
  'svg',
  NULL,
  '/templates/java-development.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across enterprise Java, Spring Boot, and backend engineering.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-JAV',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_full_stack_development',
  'Full Stack Development Certificate',
  'crs_full_stack_development',
  'svg',
  NULL,
  '/templates/full-stack-development.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across both frontend and backend technologies.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-FSD',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_frontend_development',
  'Frontend Development Certificate',
  'crs_frontend_development',
  'svg',
  NULL,
  '/templates/frontend-development.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across modern UI engineering, React, and responsive web interfaces.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-FED',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_backend_development',
  'Backend Development Certificate',
  'crs_backend_development',
  'svg',
  NULL,
  '/templates/backend-development.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across scalable APIs, relational databases, and server architecture.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-BED',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_ai_machine_learning',
  'AI & Machine Learning Certificate',
  'crs_ai_machine_learning',
  'svg',
  NULL,
  '/templates/ai-machine-learning.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across predictive modeling, feature pipelines, and applied machine learning.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-AIM',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_gen_ai_agents',
  'Gen AI & AI Agents Certificate',
  'crs_gen_ai_agents',
  'svg',
  NULL,
  '/templates/gen-ai-agents.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across autonomous agent workflows, RAG retrieval, and generative AI systems.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-GAI',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_data_science_analytics',
  'Data Science & Analytics Certificate',
  'crs_data_science_analytics',
  'svg',
  NULL,
  '/templates/data-science-analytics.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across analytical modeling, data pipelines, and actionable insights.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-DSA',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_ui_ux_design',
  'UI/UX Design Certificate',
  'crs_ui_ux_design',
  'svg',
  NULL,
  '/templates/ui-ux-design.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across design systems, user flows, and accessible interface engineering.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-UXD',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_cybersecurity',
  'Cybersecurity Certificate',
  'crs_cybersecurity',
  'svg',
  NULL,
  '/templates/cybersecurity.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across threat modeling, application hardening, and security auditing.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-SEC',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_cloud_devops',
  'Cloud & DevOps Certificate',
  'crs_cloud_devops',
  'svg',
  NULL,
  '/templates/cloud-devops.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across cloud infrastructure, CI/CD automation, and edge deployment.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-CLD',
  'active'
);

INSERT OR IGNORE INTO certificate_templates (
  id, template_name, course_id, file_type, template_file_key, template_file_url,
  canvas_width, canvas_height, field_configuration, id_prefix, status
) VALUES (
  'tpl_digital_marketing',
  'Digital Marketing Certificate',
  'crs_digital_marketing',
  'svg',
  NULL,
  '/templates/digital-marketing.svg',
  1200,
  900,
  '[{"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},{"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},{"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},{"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},{"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},{"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across technical SEO, campaign attribution, and growth optimization.","visible":true},{"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},{"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},{"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},{"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}]',
  'GRV-MKT',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_python_development',
  'GRV-TRK-01',
  'Python Development',
  'python-development',
  '',
  '6 Weeks',
  'tpl_python_development',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_java_development',
  'GRV-TRK-02',
  'Java Development',
  'java-development',
  '',
  '6 Weeks',
  'tpl_java_development',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_full_stack_development',
  'GRV-TRK-03',
  'Full Stack Development',
  'full-stack-development',
  '',
  '8 Weeks',
  'tpl_full_stack_development',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_frontend_development',
  'GRV-TRK-04',
  'Frontend Development',
  'frontend-development',
  '',
  '4 Weeks',
  'tpl_frontend_development',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_backend_development',
  'GRV-TRK-05',
  'Backend Development',
  'backend-development',
  '',
  '6 Weeks',
  'tpl_backend_development',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_ai_machine_learning',
  'GRV-TRK-06',
  'AI & Machine Learning',
  'ai-machine-learning',
  '',
  '6 Weeks',
  'tpl_ai_machine_learning',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_gen_ai_agents',
  'GRV-TRK-07',
  'Gen AI & AI Agents',
  'gen-ai-agents',
  '',
  '6 Weeks',
  'tpl_gen_ai_agents',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_data_science_analytics',
  'GRV-TRK-08',
  'Data Science & Analytics',
  'data-science-analytics',
  '',
  '6 Weeks',
  'tpl_data_science_analytics',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_ui_ux_design',
  'GRV-TRK-09',
  'UI/UX Design',
  'ui-ux-design',
  '',
  '4 Weeks',
  'tpl_ui_ux_design',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_cybersecurity',
  'GRV-TRK-10',
  'Cybersecurity',
  'cybersecurity',
  '',
  '6 Weeks',
  'tpl_cybersecurity',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_cloud_devops',
  'GRV-TRK-11',
  'Cloud & DevOps',
  'cloud-devops',
  '',
  '6 Weeks',
  'tpl_cloud_devops',
  'active'
);

INSERT OR IGNORE INTO courses (
  id, course_code, course_name, slug, description, duration, template_id, status
) VALUES (
  'crs_digital_marketing',
  'GRV-TRK-12',
  'Digital Marketing',
  'digital-marketing',
  '',
  '4 Weeks',
  'tpl_digital_marketing',
  'active'
);
