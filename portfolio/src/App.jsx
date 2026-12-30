import photo from './assets/photo.jpeg'

export default function App() {
  return (
    <>
      <header>Misbah Ahmad | F2023266786</header>
      <main>
        <section className="hero">
          <img src={photo} alt="Misbah Ahmad" />
          <h1>Misbah Ahmad</h1>
          <p>Roll Number: F2023266786</p>
          <p>Department: Computer Science</p>
          <p>Semester: 7th</p>
        </section>

        <section>
          <h2>About Me</h2>
          <p>I'm a Computer Science student at UMT who is learning machine
             learning and database systems by building projects. So far I have
             worked on churn prediction, a finance tracker and a portfolio
             website. Now I'm learning Docker and cloud deployment, and I'm
             looking for an internship where I can keep learning.</p>
        </section>

        <section>
          <h2>Education</h2>
          <h3>BS Computer Science</h3>
          <p>University of Management and Technology | 2023 – 2027 (Expected)</p>
          <p>CGPA: 3.38 / 4.0</p>
          <p>Coursework: Machine Learning, Artificial Intelligence, Data Science
             Technologies, Database Systems, Analysis of Algorithms, Probability
             & Statistics, Information Security</p>
        </section>

        <section>
          <h2>Skills</h2>
          <ul>
            <li><b>Programming:</b> Python, C++, SQL, JavaScript, PHP</li>
            <li><b>Web:</b> HTML, CSS, Bootstrap, Django, Chart.js</li>
            <li><b>Machine Learning:</b> XGBoost, LightGBM, CatBoost, Optuna, SMOTE, scikit-learn</li>
            <li><b>Data Analysis:</b> Pandas, NumPy, Matplotlib, EDA, Feature Engineering</li>
            <li><b>Databases:</b> MySQL, phpMyAdmin</li>
            <li><b>Tools:</b> XAMPP, Git, GitHub, PythonAnywhere, Netlify</li>
            <li><b>Currently learning:</b> React, Docker, AWS EC2</li>
          </ul>
        </section>

        <section>
          <h2>Projects</h2>

          <h3>Inspens: Personal Finance Tracker (June 2025)</h3>
          <ul>
            <li>Built an expense and income tracker using HTML, CSS, JavaScript, PHP and MySQL.</li>
            <li>Designed a normalized database (1NF to 3NF) with 8+ tables.</li>
            <li>Added login, admin dashboard, transaction history and Chart.js reports.</li>
            <li>Created the ERD and normalization documents using Draw.io.</li>
          </ul>

          <h3>Telecom Customer Churn Prediction (2026)</h3>
          <ul>
            <li>Built an ML pipeline using LightGBM, XGBoost and CatBoost.</li>
            <li>Used Optuna, SMOTE and weighted ensembling to reach about 0.797 F1 score.</li>
          </ul>

          <h3>Django Portfolio Website (2026)</h3>
          <ul>
            <li>Co-developed a 5-app Django website with a project partner.</li>
            <li>Deployed the backend on PythonAnywhere.</li>
          </ul>
        </section>

        <section>
          <h2>Certifications</h2>
          <h3>TechVerse Participation Certificate: CodeCrafters</h3>
          <p>UMT | January 2026</p>
          <p>Took part in a timed web development competition using HTML, CSS and JavaScript.</p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>+92 3288130338 | misba1544@gmail.com | Lahore, Pakistan</p>
          <p>
            <a href="https://www.linkedin.com/in/misbah-ahmad-189623295">LinkedIn</a>
            {' | '}
            <a href="https://github.com/MisbahAhmad2">GitHub</a>
          </p>
        </section>
      </main>
    </>
  )
}