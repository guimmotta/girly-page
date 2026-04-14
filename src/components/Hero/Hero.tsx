import React from 'react';
import styles from './Hero.module.scss';

const Hero: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>Aulas de inglês · Online & Presencial</p>
        <h1 className={styles.title}>
          Fale inglês com<br />
          <em>confiança & elegância</em>
        </h1>
        <p className={styles.subtitle}>
          Metodologia personalizada para você evoluir de verdade —
          do básico à fluência, no seu ritmo.
        </p>
        <div className={styles.ctas}>
          <button className={styles.btnPrimary}>Agendar aula gratuita ✨</button>
          <button className={styles.btnSecondary}>Conhecer a Paloma</button>
        </div>
        <p className={styles.trustLine}>
          <span>+150 alunos</span>
          <span className={styles.dot} />
          <span>Resultados reais</span>
          <span className={styles.dot} />
          <span>Metodologia própria</span>
        </p>
      </div>

      <footer className={styles.copyright}>
        © {new Date().getFullYear()} Paloma — English Teacher. Todos os direitos reservados.
      </footer>
    </section>
  );
};

export default Hero;