const gh = 'https://github.com/krinabhuva/'
export default {
  name: 'Krina Bhuva',
  role: 'Software and AI/ML, B.Tech Information Technology',
  intro: 'I’m an IT student at Charusat University with an AI/ML internship and hands-on web and app projects. I’m looking for a software or AI/ML role where I can solve real problems and keep learning.',
  about: 'I work mostly with Python and TypeScript, building with React, Next.js, React Native and FastAPI. My projects range from business analytics and resume screening to an app for an edible oil shop. Away from code, I enjoy cricket and stories.',
  email: 'bhuvakrina0708@gmail.com',
  resume: '/resume/Krina_Bhuva_Resume.pdf',
  links: [
    ['GitHub', 'https://github.com/krinabhuva'],
    ['LinkedIn', 'https://www.linkedin.com/in/krina-bhuva-5230a0340/'],
  ],
  leetcode: { solved: 95, url: '' }, // TODO: add your LeetCode profile URL
  experience: { role: 'AI/ML Intern', company: 'Dignizant Technologies LLP', dates: '05/2026 – 06/2026',
    points: ['Completed a 4-week internship with 90+ hours of training and project work.', 'Took part in artificial intelligence and machine learning tasks.'] },
  projects: [
    { name: 'DataNova AI', year: '2026', url: gh + 'DataNova_AI', stack: ['Next.js','FastAPI','PostgreSQL','scikit-learn','Gemini API'],
      problem: 'Business data in CSV and Excel files is hard to read at a glance.',
      built: 'A platform where businesses upload files and see the results on dashboards.',
      features: ['Data cleaning pipelines','Forecasting, customer grouping and anomaly detection','AI-based business insights'] },
    { name: 'CareerLens', year: '2026, team of two', url: 'https://github.com/rutvii893/CareerLens', stack: ['React','FastAPI','SQLAlchemy','Gemini API'],
      problem: 'Job seekers need to know how their resume fits a role and what to improve.',
      built: 'An AI resume screener, resume generator and career coach.', // TODO: add your personal contribution
      features: ['ATS score, missing skills and learning roadmap','Live job search and application tracking','Mock interviews and AI career coach'] },
    { name: 'Oil E-commerce Hub', year: '2025', url: gh + 'oil-Ecommerce-Hub', stack: ['TypeScript','React Native (Expo)'],
      problem: 'Customers of an edible oil shop need current prices in a language they know.',
      built: 'A shop app for browsing oils in English or Gujarati.',
      features: ['Current prices','Password-protected shopkeeper panel','Price updates, messages and bill printing'] },
  ],
  more: [
    ['KriYa AI', 'FastAPI server for an AI assistant with a Gemini-based agent.', gh + 'Gen_AI'],
    ['Sramana', 'Gujarati relaxation and wellness page, no login needed.', gh + 'Sramana'],
    ['Expense Analyzer', 'Flask app that summarises expenses with pandas and Matplotlib charts.', gh + 'expense_analyzer'],
    ['Student Marks Analyzer', 'A small Flask practice project for student marks.', gh + 'student_marks_analyzer'],
  ],
  skills: { Programming: ['Python','TypeScript','JavaScript'], Frontend: ['HTML','CSS','React','Next.js','React Native (Expo)','Tailwind CSS'],
    Backend: ['FastAPI'], Database: ['PostgreSQL'], 'AI/ML and data': ['scikit-learn','Gemini API'], Tools: ['Git','GitHub','VS Code'] },
  education: [
    ['B.Tech in Information Technology', 'Charusat University', 'CGPA 7.45'], // TODO: add start and graduation years
    ['Std. XII', 'Sanskardeep Vidhyalaya', '90.33%'],
    ['Std. X', 'Sardar Patel Vidhyabhavan', '93.77%'],
  ],
  certifications: ['Database Management System','Data Structures and Algorithms using Java','Operating System'],
  languages: 'Gujarati, Hindi and English',
}
