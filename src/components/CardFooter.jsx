import styles from './CardFooter.module.css'
const CardFooter = ({ creator }) => {
    const { name, avatar } = creator;

    return (
        <div className={styles.CardFooter}>
            <img src={avatar} alt={`Avatar of ${name}`} />
            <div className={styles.CardCreator}>
                <p>
                    Creation of
                </p>
                <a href="#">{name}</a>
            </div>

        </div>
    )
}

export default CardFooter
