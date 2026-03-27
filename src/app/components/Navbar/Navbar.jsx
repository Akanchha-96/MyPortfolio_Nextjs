import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar(){
    return(
        <nav id="nav" className={styles.navbar}>
            <h2 className={styles.title}>Akanchha Jha</h2>
            <ul className={styles.navlist}>
                <li><Link href="/home">Home</Link></li>
                <li><Link href="/education">Education</Link></li>
                <li><Link href="/skills">Skills</Link></li>
                <li><Link href="/projects">Projects</Link></li>
                <li><Link href="/contact">Contact</Link></li>
            </ul>
        </nav>
    );
}