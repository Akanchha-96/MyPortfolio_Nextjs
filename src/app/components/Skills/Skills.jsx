import Image from "next/image";
import styles from "./Skills.module.css";

const skills = [
  { name: "React", img: "/react.jpg", desc: "Building modern UI" },
  { name: "NextJs", img: "/nextjs.jpg", desc: "Building modern UI" },
  { name: "HTML", img: "/html.jpg", desc: "Web structure" },
  { name: "CSS", img: "/css.jpg", desc: "Styling layouts" },
  { name: "JavaScript", img: "/js.jpg", desc: "Logic and interaction" },
  {name: "Python", img: "/python.jpg", desc: "Backend logics, Automation and Scripting"},
  {name: "MySql", img: "/mysql.jpg", desc: "Database management and querying"},
];

export default function Skills(){
    return(
        <section id="skills" className={styles.skills}>
            <h1 className={styles["section-title"]}>Languages Learned</h1>
            <div className={styles["skill-row"]}>
                {skills.map((skill)=>(
                    <div className={styles["skill-card"]} key={skill.name}>
                        <Image src={skill.img} width={120} height={120} alt={skill.name} />
                        <h3>{skill.name}</h3>
                        <p>{skill.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}