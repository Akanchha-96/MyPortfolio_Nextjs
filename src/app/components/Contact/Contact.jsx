"use client";
import {useState} from "react";
import Image from "next/image";
import styles from "./Contact.module.css";


export default function Contact(){
    const[formData,setFormData]=useState({
        name:"",
        phone:"",
        email:"",
        subject:"",
        message:""
    });
    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("Message sent successfully");

    };
    return(
        <section id="contact" className={styles.contact}>
            <h1 className={styles["contact-title"]}>Contact With Me</h1>
            <div className={styles["contact-container"]}>
                <div className={styles["contact-pcard"]}>
                    <Image src="/collab2.jpg" alt="profile" width={300} height={200} className={styles["contact-image"]} />
                    <h2>Akanchha Jha</h2>
                    <h4>Full Stack Web Developer</h4>
                    <p>
                        Thank you for having a look at my portfolio!
                        I'm always open to new opportunities and collaborations.
                        Let's build something amazing together.
                    </p>
                    <p><b>Phone:</b> +91 7903812915</p>
                    <p><b>Email:</b> akanchhajha96@gmail.com</p>
                    <h5>FIND ME ON</h5>
                    <div className={styles.find}>
                        <a href="#" target="_blank">
                            <i className="fa fa-linkedin"></i>
                        </a>
                        <a href="https://www.facebook.com/akanksha.jha.5201" target="_blank">
                            <i className="fa fa-facebook"></i>
                        </a>
                        <a href="mailto:akankshajha148@gmail.com">
                            <i className="fa fa-envelope"></i>
                        </a>
                    </div>
                </div>
                <div className={styles["contact-fcard"]}>
                    <form onSubmit={handleSubmit}>
                        <div className={styles["input-row"]}>
                            <div>
                                <label>Your Name</label>
                                <input type="text" placeholder="Enter your name" required name="Name" value={formData.name} onChange={handleChange}/>
                            </div>
                            <div>
                                <label>Phone Number</label>
                                <input type="text" placeholder="Enter your phone" value={formData.phone} onChange={handleChange}/>
                            </div>
                        </div>
                        <label>Email</label>
                        <input type="email" placeholder="Enter your email" required name="Email" value={formData.email} onChange={handleChange}/>
                        <label>Subject</label>
                        <input type="text" placeholder="Enter subject" value={formData.subject} onChange={handleChange}/>
                        <label>Message</label>
                        <textarea placeholder="Write your message..." value={formData.message} onChange={handleChange}></textarea>
                        <button>SEND MESSAGE</button>
                    </form>
                </div>
            </div>
    </section>
        

    );
}