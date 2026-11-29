/* ====== EDIT YOUR DETAILS HERE ====== */
export const USERNAME = 'dadithya01' // your GitHub username
export const GITHUB = `https://github.com/${USERNAME}`

export const me = {
  name: 'Duvindu Adithya',
  email: 'duvindu.a.adithya@gmail.com',
  headline: 'Building reliable software, one project at a time.',
  status: 'Available for internships',
  photo: 'src/me/Me.jpg', // your photo, e.g. '/me.jpg' (put the file in the public/ folder). Leave empty to show initials.
  bio: 'Software Engineering undergraduate building full-stack and mobile apps with the MERN stack, React Native and Spring Boot. Currently exploring AI/ML development.',
  cv: '/cv.pdf', // put your CV in the public/ folder as cv.pdf
  cvThumb: '/cv-preview.png', // optional preview image of page 1, e.g. '/cv-preview.png'
  whatsapp: ' https://wa.me/94702781144', // link to WhatsApp chat, e.g. 'https://wa.me/1234567890'
  links: [['GitHub', GITHUB], ['LinkedIn', 'https://www.linkedin.com/in/duvindu-adithya-1a271a442/']],
}
/* Contact form: create a free form at https://formspree.io, then paste its URL here.
   Until you do, the form falls back to opening your email app with the message filled in. */
export const FORM_ENDPOINT = 'https://formspree.io/f/xaeozzov'

export const stack = [
  ['React', 'react'], ['Node.js', 'nodejs'], ['Java', 'java'], ['Spring Boot', 'spring'], ['TypeScript', 'typescript'], ['Python', 'python'],
  ['MongoDB', 'mongodb'], ['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['Docker', 'docker'], ['Git', 'git'], ['Tailwind CSS', 'tailwindcss'],
] // [name, devicon slug] – see https://devicon.dev for more
export const services = [
  ['Frontend', 'Responsive web and mobile interfaces with React, React Native and Tailwind CSS.', 'M4 5h16v11H4zM9 20h6M12 16v4'],
  ['Backend', 'Secure REST APIs with Spring Boot, Node.js and Express, protected with JWT authentication.', 'M5 6h14M5 12h14M5 18h14M8 6v0M8 12v0M8 18v0'],
  ['Databases', 'Relational and NoSQL design with MySQL, PostgreSQL, MongoDB and Firebase.', 'M5 6c0-2 14-2 14 0v12c0 2-14 2-14 0zM5 12c0 2 14 2 14 0'],
  ['DevOps', 'Docker, Git and Maven workflows, plus microservices with Spring Cloud.', 'M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14'],
]
export const skills = [ // [category, [[skill], ...]]. Add a level, e.g. ['React', 4], to show 1-5 dots on that skill.
  ['Languages', [['Java'], ['JavaScript'], ['TypeScript'], ['Python'], ['SQL'], ['HTML5'], ['CSS3']]],
  ['Backend', [['Spring Boot'], ['Spring Data JPA'], ['Spring Security'], ['Node.js'], ['Express.js'], ['REST APIs'], ['JWT Authentication'], ['Hibernate']]],
  ['Frontend', [['React'], ['React Native'], ['JavaFX'], ['Tailwind CSS'], ['Bootstrap']]],
  ['Databases', [['MySQL'], ['PostgreSQL'], ['MongoDB'], ['Firebase']]],
  ['Tools & DevOps', [['Git'], ['GitHub'], ['Maven'], ['Docker'], ['Postman'], ['IntelliJ IDEA'], ['VS Code'], ['Figma']]],
  ['Architecture & Design', [['MVC'], ['Layered Architecture'], ['Client-Server'], ['Microservices'], ['OOP'], ['CRUD'], ['DBMS']]],
  ['Soft skills', [['Adaptability'], ['Attention to Detail'], ['Continuous Learning']]],
]
export const projects = [ // add repo: '...' and demo: '...' to link a project directly (repo defaults to your GitHub profile)
  { t: 'Habit-GO', d: 'Habit tracking mobile app to build daily habits, track streaks and monitor productivity goals.', tech: ['React Native', 'Node.js', 'MongoDB', 'Tailwind CSS'] },
  { t: 'Direct Root', d: 'Spring Boot backend with secure REST APIs, layered architecture and JPA/Hibernate persistence.', tech: ['Spring Boot', 'Spring Security', 'MySQL'] },
  { t: 'Parkly – Smart Parking', d: 'Cloud-native microservice system for real-time parking search, reservation and payment. In progress.', tech: ['Spring Cloud', 'Eureka', 'API Gateway', 'MongoDB', 'JWT'] },
  { t: 'Gym Management System', d: 'Desktop gym management app in JavaFX with a layered DAO, BO and DTO architecture.', tech: ['Java', 'JavaFX', 'MySQL'] },
]
export const timeline = [
  ['2024 – Pending', 'Graduate Diploma in Software Engineering (GDSE)', 'Institute of Software Engineering (IJSE), Sri Lanka'],
  ['2023', 'GCE Ordinary Level Examination', 'Sri Sumangala College, Panadura'],
]
export const posts = [
  ['How I structure a React project', 'Mar 2026', '5 min read'],
  ['What I learned building my first REST API', 'Jan 2026', '7 min read'],
  ['Git habits every student should build early', 'Nov 2025', '4 min read'],
]
/* ==================================== */
