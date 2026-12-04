import styles from './Header.module.css'
import avatar from './../assets/avataaars.svg'

function Header() {

    return <>
    <section className={`d-flex flex-column justify-content-center align-items-center text-white ${styles.headerBody} vh-100`}>
        <img src={avatar} alt="Start Bootstrap" className={styles.headerImg} />
        <h1 className={`text-uppercase ${styles.textH1} py-5`} >Start Bootstrap</h1>

        <p className={styles.textP}>Graphic Artist - Web Designer - Illustrator</p>
    </section>
    </>
}

export default Header