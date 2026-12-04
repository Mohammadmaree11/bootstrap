import styles from './Footer.module.css'

function Footer() {

    return <>
    <footer className={`text-center text-white py-4 ${styles.footerBgColor}`}>
        Copyright © Your Website 2026
    </footer>
    </>
}

export default Footer