import styles from "./Education.module.css";

const educationDetails = [
  {
    degree: "B.Tech in Computer Science",
    college: "Silicon Institute of Technology",
    year: "2015 - 2019",
    score: "CGPA: 8.6",
    desc: "Strong foundation in programming and full stack development."
  },
  {
    degree: "Intermediate(Science)",
    college: "Kairali School,Ranchi",
    year: "2012 - 2014",
    score: "83.2%",
    desc: "Focused on Mathematics and Science"
  },
  {
    degree: "Matriculation",
    college: "St. Annes Girls School",
    year: "2011 - 2012",
    score: "81.4%",
    desc: "Built a strong academic base."
  }
];

export default function Education(){
    return(
        <section id="education" className={styles.section}>
            <h1 className={styles.title}>Education</h1>
            <div className={styles.timeline}>
                {educationDetails.map((educ,index)=>(
                    <div key={index} className={styles.eduCard}>
                        <h3>{educ.degree}</h3>
                        <p><b>{educ.college}</b></p>
                        <small>{educ.year}</small>
                        <span className={styles.badge}>{educ.score}</span>
                        <p>{educ.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}