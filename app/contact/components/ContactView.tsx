import type { ContactPageContent } from "../../../types/pageContent.types";
import styles from "./styles.module.scss";

type ContactViewProps = {
  content: ContactPageContent;
};

const ContactView = ({ content }: ContactViewProps) => {
  const headingButton = content.headingButtonContactpage;

  return (
    <section className={styles.contact}>
      <div className={styles.frame}>
        <form className={styles.form}>
          {headingButton && (
            <p className={styles.headerText}>{headingButton.heading}</p>
          )}

          <div className={styles.row}>
            <input
              className={styles.input}
              type="text"
              placeholder="First name"
              aria-label="First name"
            />
            <input
              className={styles.input}
              type="text"
              placeholder="Last name"
              aria-label="Last name"
            />
          </div>

          <input
            className={styles.input}
            type="text"
            placeholder="Email"
            aria-label="Email"
          />

          <input
            className={`${styles.input} ${styles.message}`}
            type="text"
            placeholder="Message"
            aria-label="Message"
          />

          <div className={styles.actions}>
            <button className={styles.submitButton} type="submit">
              {headingButton?.button}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactView;
