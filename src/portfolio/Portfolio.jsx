import cabin from './../assets/portfolio/cabin.png'
import cake from './../assets/portfolio/cake.png'
import circus from './../assets/portfolio/circus.png'
import game from './../assets/portfolio/game.png'
import safe from './../assets/portfolio/safe.png'
import submarine from './../assets/portfolio/submarine.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import styles from './Portfolio.module.css'

function Portfolio() {

    return <>
        <section className="portfolio py-5">
            <div className="container">
                <h2 className={`text-uppercase ${styles.textH}`}>Portfolio</h2>
                <div className="row g-4">
                    <div iv className="col-md-4">
                          <div className={styles.portfolioItem}>
                        <img src={cabin} className="card-img-top rounded" alt="Cabin" />
                        <div className={styles.overlay}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                        </div>
                    </div>
                    <div iv className="col-md-4">
                          <div className={styles.portfolioItem}>
                        <img src={cake} className="card-img-top rounded  " alt="Cake" />
                        <div className={styles.overlay}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                        </div>
                    </div>
                    <div iv className="col-md-4">
                          <div className={styles.portfolioItem}>
                        <img src={circus} className="card-img-top rounded" alt="Circus" />
                        <div className={styles.overlay}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                        </div>
                    </div>

                    <div iv className="col-md-4">
                          <div className={styles.portfolioItem}>
                        <img src={game} className="card-img-top rounded" alt="Game" />
                        <div className={styles.overlay}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                        </div>
                    </div>
                    <div iv className="col-md-4">
                          <div className={styles.portfolioItem}>
                        <img src={safe} className="card-img-top rounded" alt="Safe" />
                        <div className={styles.overlay}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                        </div>
                    </div>
                    <div iv className="col-md-4">
                          <div className={styles.portfolioItem}>
                        <img src={submarine} className="card-img-top rounded" alt="Submarine" />
                        <div className={styles.overlay}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
}
export default Portfolio