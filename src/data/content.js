// EDIT YOUR DETAILS HERE.
export const profile = {
  email: 'davidson.dev31@gmail.com',
  phone: '8508189494',
  github: 'https://github.com/itsdavidson',
  linkedin: 'https://www.linkedin.com/in/davidson31',
  formEndpoint: '',   // optional: 'https://formspree.io/f/xxxxxxx' sends messages straight to your inbox
  resume: './Davidson_Resume_2026.pdf',
  photo: './profile.webp',
  aboutPhoto: './about.webp',
}
// image: put a screenshot in /public and write './name.png'. demo: paste a real live link only.
export const projects = [
  { icon: 'Bot', period: 'Jul 2025 – Oct 2025', title: 'College Information & Student Support Chatbot',
    text: 'An AI-based chatbot giving real-time college information on courses, fees and faculty to 50+ students, with a Flask and MongoDB backend and a responsive Tailwind CSS frontend.',
    features: ['Automated college enquiries','Department information','HOD appointment assistance','Principal appointment management','Interactive yes/no conversation flow','Voice input using Web Speech API','Chat history management','MongoDB database integration'],
    tech: ['Python','Flask','MongoDB','HTML5','CSS3','JavaScript','Tailwind CSS'], image: './projects/campus-connect.webp', github: 'https://github.com/itsdavidson/college_page', demo: '' },
  { icon: 'Package', period: 'Nov 2025 – May 2026', title: 'Asset Management System (AMS)',
    text: 'A full-stack Asset Management System built to manage 100+ company asset records, with a Prisma ORM data layer and well-structured REST APIs for secure frontend-backend communication.',
    features: ['Asset tracking and records','Prisma ORM database layer','REST APIs','Secure frontend-backend communication'],
    tech: ['React.js','Next.js','Node.js','Express.js','TypeScript','Prisma ORM'], image: './projects/assettrack.webp', github: 'https://github.com/itsdavidson/AssetManagementSystem', demo: '' },
  { icon: 'BrainCircuit', title: 'Student Academic Performance Prediction',
    text: 'An AI-powered academic prediction system that analyzes student performance data and helps estimate academic outcomes using machine learning techniques.',
    features: ['Student academic data analysis','Attendance analysis','Internal assessment marks','Assignment performance','Previous examination results','Study hours analysis','Practical performance analysis','Machine learning-based prediction'],
    tech: ['Python','Machine Learning','Flask','MongoDB','HTML','CSS','JavaScript'], image: './projects/edupredict.webp', github: '', demo: '' },
  { icon: 'Sprout', title: 'Smart Farm Management System',
    text: 'A web-based farm management application designed to help farmers organize and manage agricultural activities, crop information, expenses and farming records efficiently.',
    features: ['Farmer dashboard','Crop management','Farm activity tracking','Agricultural expense management','Income and profit tracking','Inventory management','Crop records','Responsive dashboard'],
    tech: [] /* add the technologies you really used */, image: './projects/agrimanage.webp', github: '', demo: '' },
]
export const skills = {
  Frontend: ['React.js','Next.js','HTML5','CSS3','JavaScript (ES6+)','TypeScript','Tailwind CSS'],
  Backend: ['Node.js','Express.js','Flask','REST API Development'],
  Database: ['MongoDB','Prisma ORM','MySQL'],
  Languages: ['JavaScript','TypeScript','Python','Java'],
  Testing: ['Manual Testing','API Testing','Postman','Debugging'],
  Tools: ['Git','GitHub','VS Code','npm'],
}
// Certificates + awards share one section. type: 'cert' | 'award'. image lives in /public/certs (no image = trophy card).
export const achievements = [
  { type: 'award', title: 'Best Outgoing Student Award', issuer: "St. John's College Day", date: '20 Apr 2026', image: './certs/best-outgoing-student.webp' },
  { type: 'award', title: 'Second Prize, Web Designing', issuer: 'Jay Shriram Engineering College', date: '', image: '' },
  { type: 'award', title: 'Third Prize, Web Drizzle (Web Designing)', issuer: "St. Mary's College, Thoothukudi · Innosphere'26", date: '24 Feb 2026', image: './certs/innosphere-web-drizzle.webp' },
  { type: 'award', title: 'Third Prize, Web Designing', issuer: "Kamaraj College · KAMCAM'26", date: '2026', image: './certs/kamcam-web-designing.webp' },
  { type: 'award', title: 'Positive Influencer', issuer: 'BCA Farewell', date: '', image: './certs/positive-influencer.webp' },
  { type: 'cert', title: 'OCI 2025 Certified AI Foundations Associate', issuer: 'Oracle University', date: 'Aug 2025 · valid until Aug 2027', image: './certs/oracle-oci-ai-foundations.webp', link: './certs/oracle-oci-ai-foundations.pdf' },
  { type: 'cert', title: 'Claude Code in Action', issuer: 'Anthropic', date: 'Apr 2026', image: './certs/claude-code-in-action.webp', link: 'https://verify.skilljar.com/c/x3tjwwqayace' },
  { type: 'cert', title: 'UNXT Soft Skills Development (165 hrs)', issuer: 'SGBS Unnati Foundation', date: 'Aug – Oct 2025', image: './certs/unxt-soft-skills.webp', link: './certs/unxt-soft-skills.pdf' },
  { type: 'cert', title: 'ICAPO 2026, Certificate of Participation', issuer: "St. Xavier's College (Autonomous), Palayamkottai", date: '18 Sep 2026', image: './certs/icapo-2026.webp' },
]
export const awards = achievements.filter(a => a.type === 'award')
export const certificates = achievements.filter(a => a.type === 'cert')
