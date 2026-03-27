import Image from "next/image";
import styles from "./HomeSection.module.css";

export default function HomeSection(){

    return(
        <section id="home" className={styles.home}>
            <div>
                <h1> Akanksha Jha</h1>
                <h2 className={styles["anim-text"]}>Full Stack Developer</h2>
                <p>Gurgaon,Haryana,India</p>
                <p>7903812915, akankshajha148@gmail.com</p>
                <div className={styles.innerdiv} >
                    <p>
                        A self-taught full stack developer with a strong interest in building clean, responsive, and user-friendly websites. 
                        I have learned React,HTML, CSS,JavaScript and Python through online resources and hands-on practice, and I enjoy turning ideas into working web pages.
                        I believe in learning by doing, so I continuously build small projects to improve my skills and understanding.
                        I am motivated, curious, and always eager to learn new technologies. My goal is to grow as a developer, gain real-world experience, and contribute to meaningful projects. I am motivated, curious, and always eager to learn new technologies. My goal is to grow as a developer, gain real-world experience, and contribute to meaningful projects.
                    </p>
                    <a href="/Akanksha.pdf" target="_blank" className="btnclass">
                        <button 
                          style={{
                            color: "white",
                            backgroundColor: "rgb(33, 36, 40)",
                            width: "100px",
                            height: "50px",
                            border: "1px solid white",
                            
                          }}
                        >
                            Resume
                        </button>
                    </a>
                    <p className={styles.findtext}>Find me at:</p>
                </div>
            </div>
            <div className={styles["home-img"]}>
                <Image src="/pro_pic.png" width={500} height={500} alt="profile" />
            </div>
        </section>
    );
}