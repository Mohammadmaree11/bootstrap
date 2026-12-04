import styles from "./Navbar.module.css"
function Navbar() {

    return <>
<nav className={`navbar navbar-expand-lg ${styles.navbarBgColor} py-4`}>
  <div className="container ">
    <a className={`navbar-brand text-uppercase text-white ${styles.navbarLogo}`} href="#">Start Bootstrap</a>
   <button
  className={`navbar-toggler ${styles.toggler}`}
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#navbarNav"
  aria-label="Toggle navigation"
>
  MENU
  <span className={`navbar-toggler-icon ${styles.togglerIcon}`} />
</button>
    <div className="collapse navbar-collapse" id="navbarNav">
     <ul className={`navbar-nav ms-auto ${styles.navList}`}>
        <li className="nav-item">
          <a className={`nav-link active text-uppercase text-white ${styles.navLink}`} aria-current="page" href="#">Portfolio</a>
        </li>
        <li className="nav-item">
          <a className={`nav-link  text-uppercase text-white ${styles.navLink}`} aria-current="page" href="#">About</a>
        </li>
         <li className="nav-item">
          <a className={`nav-link  text-uppercase text-white ${styles.navLink}`} aria-current="page" href="#">Contact</a>
        </li>
       
      </ul>
    </div>
  </div>
</nav>

 </>
}

export default Navbar