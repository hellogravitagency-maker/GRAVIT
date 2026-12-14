-- Seed the built-in GRAVIT Editorial Certificate Template matching the official design
INSERT OR IGNORE INTO certificate_templates (
  id,
  template_name,
  course_id,
  file_type,
  template_file_key,
  template_file_url,
  canvas_width,
  canvas_height,
  field_configuration,
  id_prefix,
  status
) VALUES (
  'tpl_gravit_editorial',
  'GRAVIT Official Internship Template',
  NULL,
  'svg',
  NULL,
  '/templates/gravit-editorial-blank.svg',
  1200,
  900,
  '[
    {"id":"f_vcourse","key":"course_name","label":"Sidebar Vertical Course","type":"text","x":240,"y":760,"width":420,"fontFamily":"Inter","fontSize":18,"fontWeight":"500","fontStyle":"normal","color":"#E4E4E7","align":"left","rotation":-90,"uppercase":true,"templateText":"{{course_name}}","visible":true},
    {"id":"f_intro","key":"custom_intro","label":"Presentation Lead","type":"text","x":468,"y":248,"width":480,"fontFamily":"Inter","fontSize":19,"fontWeight":"400","fontStyle":"normal","color":"#3F3F46","align":"left","rotation":0,"uppercase":false,"templateText":"This certificate is proudly presented to","visible":true},
    {"id":"f_name","key":"student_name","label":"Student Name","type":"text","x":468,"y":292,"width":580,"fontFamily":"Instrument Serif","fontSize":64,"fontWeight":"400","fontStyle":"italic","color":"#111111","align":"left","rotation":0,"underline":true,"uppercase":false,"templateText":"{{student_name}}","visible":true},
    {"id":"f_inst","key":"institution","label":"College / University","type":"text","x":468,"y":388,"width":580,"fontFamily":"Inter","fontSize":19,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"{{institution}}","visible":true},
    {"id":"f_roll","key":"roll_number","label":"Roll Number","type":"text","x":468,"y":424,"width":520,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Roll No: {{roll_number}}","visible":true},
    {"id":"f_body","key":"body_text","label":"Completion Statement","type":"multiline","x":468,"y":476,"width":620,"height":108,"fontFamily":"Inter","fontSize":17,"fontWeight":"400","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"For successfully completing an intensive internship in {{course_name}} at Gravit. During the internship, {{first_name}} demonstrated exceptional skill, dedication, and technical competence across both frontend and backend technologies.","visible":true},
    {"id":"f_dur","key":"duration_grade","label":"Duration & Grade","type":"text","x":468,"y":600,"width":640,"fontFamily":"Inter","fontSize":17,"fontWeight":"700","fontStyle":"normal","color":"#111111","align":"left","rotation":0,"uppercase":false,"templateText":"Duration: {{start_date}} – {{end_date}}  •  Grade: {{grade}}","visible":true},
    {"id":"f_issue","key":"issue_date","label":"Issue Date","type":"text","x":468,"y":744,"width":400,"fontFamily":"Inter","fontSize":13,"fontWeight":"500","fontStyle":"normal","color":"#71717A","align":"left","rotation":0,"uppercase":false,"templateText":"Issued on {{issue_date}}","visible":true},
    {"id":"f_cid","key":"certificate_id","label":"Certificate ID","type":"text","x":468,"y":776,"width":480,"fontFamily":"Inter","fontSize":17,"fontWeight":"500","fontStyle":"normal","color":"#27272A","align":"left","rotation":0,"uppercase":false,"templateText":"Unique ID: {{certificate_id}}","visible":true},
    {"id":"f_qr","key":"qr_code","label":"Verification QR Code","type":"qr","x":988,"y":676,"width":134,"height":134,"fontFamily":"Inter","fontSize":12,"fontWeight":"500","fontStyle":"normal","color":"#52525B","align":"center","rotation":0,"uppercase":false,"templateText":"Scan to Verify","visible":true}
  ]',
  'GRV-INT',
  'active'
);
