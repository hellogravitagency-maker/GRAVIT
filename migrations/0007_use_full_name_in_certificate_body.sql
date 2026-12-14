-- Use student's full name ({{student_name}}) in certificate completion statement paragraphs

UPDATE certificate_templates
SET field_configuration = REPLACE(field_configuration, '{{first_name}}', '{{student_name}}'),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE field_configuration LIKE '%{{first_name}}%';
