
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  industry TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  project_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE projects
ADD COLUMN IF NOT EXISTS image_url TEXT,
ADD COLUMN IF NOT EXISTS project_url TEXT;

INSERT INTO projects (title, industry, description)
VALUES 
('AI Analytics Dashboard', 'SaaS / Tech', 'Real-time data visualization platform'),
('Finance Banking App', 'Finance', 'Secure banking interface'),
('E-Commerce Experience', 'Retail', 'Next-gen shopping platform'),
('Healthcare Portal', 'Healthcare', 'Smart appointment system'),
('Real Estate Showcase', 'Real Estate', '3D property tours'),
('Gaming Landing Page', 'Entertainment', 'Immersive neon experience');
select * from projects;
