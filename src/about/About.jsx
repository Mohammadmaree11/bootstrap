import styles from "./About.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
function About() {

    return <>
        <section className={`about py-5 ${styles.aboutBgColor}`}>
            <div className="container text-white">
                <h2 className={`text-uppercase text-center ${styles.textH}`}>About</h2>
                <div className="row justify-content-center">
                    <div className="col-lg-4">
                        <p className={`lead ${styles.textP}`}>
                            Freelancer is a free bootstrap theme created by
                            Start Bootstrap. The download includes the
                            complete source files including HTML, CSS, and
                            JavaScript as well as optional SASS stylesheets
                            for easy customization.
                        </p>
                    </div>
                    <div className="col-lg-4">
                        <p className={`lead ${styles.textP}`}>
                            You can create your own custom avatar for the
                            masthead, change the icon in the dividers, and
                            add your email address to the contact form to
                            make it fully functional!
                        </p>
                    </div>
                </div>
                <div className="text-center mt-4">
                    <a className={`btn btn-outline-light ${styles.downloadBtn}`}
                        href="https://startbootstrap.com/theme/freelancer">
                        <FontAwesomeIcon icon={faDownload} className="me-2" />
                        Free Download!
                    </a>
                </div>
            </div>
        </section>
    </>
}
export default About