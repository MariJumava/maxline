import registrationBG from "../assets/imgs/registrationBG.jpg";
import logo from "../assets/imgs/logo.png";
import registrationGold from "../assets/imgs/registrationGold.png";
import registrationBlueGold from "../assets/imgs/registrationBlueGold.png";
import zeusImg from "../assets/imgs/olympus.png";
import styles from "./registrationPage.module.css";
import registrationSphere from "../assets/imgs/registrationSphere.png";
import FreespinsBlock from "../components/FreespinsBlock/FreespinsBlock";
import RegistrationForm from "../components/RegistrationForm/RegistrationForm";

export default function RegistrationPage() {
    return (
        <section className={styles.registartionPage}>
            <img src={registrationBG} alt="" className={styles.registartionPage__bgWrapper} />
            <img 
                src={registrationSphere} 
                alt="" 
                className={styles.registartionPage__sphere}
                loading="lazy"
                decoding="async"
            />
            <div className={styles.registartionPage__container}>
                <div className={styles.registartionPage__registrAside}>
                    <RegistrationForm />
                </div>
                <div className={styles.registartionPage__logo}>
                    <img src={logo} alt="" loading="eager" />
                </div>
                <div className={styles.registartionPage__freespins}>
                    <FreespinsBlock />
                </div>
                <img 
                    src={registrationBlueGold} 
                    alt="" 
                    className={styles.registartionPage__blueGold}
                    loading="lazy"
                    decoding="async"
                />
                <img 
                    src={registrationGold} 
                    alt="" 
                    className={styles.registartionPage__gold} 
                    loading="lazy"
                    decoding="async" 
                />
                <img src={zeusImg} alt="" className={styles.registartionPage__zeus} loading="lazy" />
                <div className={styles.registartionPage__blueBlur}></div>
                <div className={styles.registartionPage__purpleBlur}></div>
            </div>
        </section>
    )
}