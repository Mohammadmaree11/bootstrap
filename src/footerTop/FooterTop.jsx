import styles from "./FooterTop.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
    faFacebookF,
    faTwitter,
    faLinkedinIn,
    faDribbble
} from '@fortawesome/free-brands-svg-icons';
function FooterTop() {
    return <>
         <section className={styles.BodyFooter}>
      <div className="container">
        <div className="row text-center g-5">
          <div className="col-lg-4">
            <h4 className={styles.title}>LOCATION</h4>
            <p className={styles.description}>
              2215 John Daniel Drive
              <br />
              Clark, MO 65243
            </p>
          </div>
          <div className="col-lg-4">
            <h4 className={styles.title}>AROUND THE WEB</h4>
            <div className="d-flex justify-content-center gap-2">
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <FontAwesomeIcon icon={faFacebookF} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Dribbble">
                <FontAwesomeIcon icon={faDribbble} />
              </a>
            </div>
          </div>
          <div className="col-lg-4">
            <h4 className={styles.title}>ABOUT FREELANCER</h4>
            <p className={styles.description}>
              Freelance is a free to use, MIT licensed
              Bootstrap theme created by :  Mohammad Maree
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
}
export default FooterTop