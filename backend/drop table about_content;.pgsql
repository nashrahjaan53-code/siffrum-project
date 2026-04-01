drop table about_content;
CREATE TABLE about_content (
  id SERIAL PRIMARY KEY,
  section VARCHAR(50) NOT NULL UNIQUE,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT,
  hero_image_url TEXT,
  paragraphs TEXT[],
  pills TEXT[],
  cards JSONB[],
  team_members JSONB[],
  stats JSONB[],
  testimonials JSONB[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_by VARCHAR(255)
);

INSERT INTO about_content (section, hero_title, paragraphs, pills, cards) VALUES (
  'main',
  'We Build Digital Products That Shape the Future',
  ARRAY[
    'Siffrum is a forward-thinking digital studio that blends creativity, engineering, and immersive design to craft high-performance web experiences. We don''t just build websites — we architect digital systems, experiences, and brands.',
    'We specialize in interactive web, 3D experiences, scalable applications, and next-generation user interfaces that feel alive, intuitive, and powerful. Every project is designed with precision, performance, and aesthetics in mind.',
    'Our work sits at the intersection of design, technology, and innovation — making digital experiences that are not only beautiful but future-proof.'
  ],
  ARRAY['Modern UI', '3D Web', 'Performance', 'Scalability', 'UX Design', 'Innovation', 'Interactive'],
  ARRAY[
    '{"title": "Our Mission", "text": "To empower businesses with futuristic digital solutions that elevate user experience, strengthen brand identity, and drive measurable growth.", "icon": "target"}',
    '{"title": "Our Vision", "text": "To redefine digital experiences by creating immersive, interactive, and visually breathtaking technology that inspires users.", "icon": "eye"}',
    '{"title": "Our Approach", "text": "We combine deep technical expertise with creative design thinking to deliver solutions that are elegant, fast, and scalable.", "icon": "layers"}',
    '{"title": "What We Build", "text": "High-performance websites, interactive 3D experiences, scalable web applications, digital platforms, and modern UI systems for ambitious brands.", "icon": "code"}'
  ]::JSONB[]
);
select * from about_content;