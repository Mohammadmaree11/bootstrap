import styles from "./Contact.module.css"

function Contact() {

    return <>
        <section className={`contact py-5 `}>
            <div className="container">
                <h2 className={`text-uppercase text-center ${styles.textH}`}>Contact Me</h2>
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-xl-7">
                        <form>
                            <div className="form-floating mb-3">
                                <input
                                    type="text"
                                    className={`form-control ${styles.formInput}`}
                                    id="fullName"
                                    placeholder="Full name"
                                />
                                <label htmlFor="fullName">Full name</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input
                                    type="email"
                                    className={`form-control ${styles.formInput}`}
                                    id="email"
                                    placeholder="Email address"
                                />
                                <label htmlFor="email">Email address</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="tel" className={`form-control ${styles.formInput}`} id="phone" placeholder="Phone number"
                                />
                                <label htmlFor="phone">Phone number</label>
                            </div>
                            <div className="form-floating mb-3">
                                <textarea
                                    className={`form-control ${styles.formInput} ${styles.message}`}
                                    id="message"
                                    placeholder="Message"
                                />
                                <label htmlFor="message">Message</label>
                            </div>
                            <button
                                type="submit"
                                className={`btn ${styles.sendBtn}`}
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    </>
}
export default Contact