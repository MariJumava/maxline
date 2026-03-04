// import React from 'react';
// import styles from "./app.module.css";
// import RegistrationForm from "./components/RegistrationForm/RegistrationForm";
// import mainBg from "./assets/imgs/registrationBG.jpg";
import { BrowserRouter } from "react-router-dom";
import RootRouter from "./routes/RootRouter";

function App() {
  return (
    // <div className={styles.landing}>
    //   <header className={styles.header}>
    //     <h1 className={styles.logo}>
    //       <span className={styles.logoCasino}>Casino</span>
    //       <span className={styles.logoBet}>Bet</span>
    //     </h1>
    //   </header>

    //   <section className={styles.hero}>
    //     <img src={mainBg} alt="" className={styles.heroBg} />
    //     <div className={styles.heroOverlay} />

    //     <div className={styles.heroContent}>
    //       <p className={styles.promoSubtext}>за регистрацию</p>
    //       <p className={styles.bigNumber}>200</p>
    //       <p className={styles.promoText}>Фриспинов</p>
    //     </div>
    //   </section>

    //   <aside className={styles.regPanel}>
    //     <RegistrationForm />
    //   </aside>
    // </div>
    <BrowserRouter>
      <RootRouter />
    </BrowserRouter>
  );
}

export default App;
