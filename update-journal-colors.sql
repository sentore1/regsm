-- Update journal colors to blue palette

UPDATE journals 
SET cover_color = '#1e5a8e', accent_color = '#5ca8d8'
WHERE slug = 'afrotropical-environment-and-wildlife';

UPDATE journals 
SET cover_color = '#0d4a7a', accent_color = '#4a9fd8'
WHERE slug = 'issues-and-perspectives-on-african-science';

UPDATE journals 
SET cover_color = '#16477d', accent_color = '#6ba8d8'
WHERE slug = 'theriologica-africana';
