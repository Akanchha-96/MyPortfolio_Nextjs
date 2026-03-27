import Image from "next/image";
import Link from "next/link";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "QR Scanner App",
    image: "/qrscanner.jpg",
    desc: "Web based QR scanner for event passes using JavaScript.",
    link: "https://github.com/Akanchha-96/qr-scanner-web.git",
  },
   {
    title: "E-Commerce App",
    image: "/ecommerce.jpg",
    desc: "Web based QR scanner for event passes using JavaScript.",
    link: "https://github.com/Akanchha-96/E-commerceAPP",
  },
   {
    title: "HRMS Lite App",
    image: "/hrms.jpg",
    desc: "Web based QR scanner for event passes using JavaScript.",
    link: "https://github.com/Akanchha-96/hrms-Lite-app",
  },
  {
    title: "YouTube UI Clone",
    image: "/Youtube.jpg",
    desc: "Frontend clone of YouTube interface using HTML & CSS.",
    link: "https://github.com/Akanchha-96/UtubeUI.git",
  },
  {
    title: "LocalStorage Project",
    image: "/Userdetail.jpg",
    desc: "Fetching data from browser local storage.",
    link: "https://github.com/Akanchha-96/Userdetails.git",
  },
  {
    title: "Snake & Ladder Game",
    image: "/board.jpg",
    desc: "Classic game built using JavaScript.",
    link: "https://github.com/Akanchha-96/Snake-LadderGame.git",
  },
  {
    title: "Periodic Table(HTML & CSS)",
    image: "/html_css.jpg",
    desc: "Periodic Table using HTML and CSS only",
    link: "https://github.com/Akanchha-96/periodictableusingHTML_CSSonly.git",
  },
  {
    title: "Periodic Table(Flexbox)",
    image: "/flexbox.jpg",
    desc: "Periodic Table using Flexbox",
    link: "https://github.com/Akanchha-96/periodictableusingflex.git",
  },
  {
    title: "Periodic Table(CSS Grid)",
    image: "/CSSGrid.jpg",
    desc: "Periodic Table using CSS Grid",
    link: "https://github.com/Akanchha-96/periodictablewithgrid.git",
  },
  {
    title: "Chess Game",
    image: "/chessnew.jpg",
    desc: "Classic Chess game built using JavaScript.",
    link: "https://github.com/Akanchha-96/ChessGame.git",
  },
];

export default function Projects(){
    return(
        <section id="projects">
            <h1 className={styles["section-title"]}>Projects</h1>

            <div className={styles["project-grid"]}>
                {projects.map((project) => (
                <a
                    key={project.title}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                >
                    <div className={styles["project-card"]}>
                        <Image src={project.image} alt={project.title} width={320} height={200}/>

                        <div className={styles["project-content"]}>
                            <h3>{project.title}</h3>
                            <p>{project.desc}</p>
                        </div>
                    </div>
                </a>
                ))}
            </div>
    </section>

    );
}