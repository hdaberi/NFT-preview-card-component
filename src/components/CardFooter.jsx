import styles from './CardFooter.module.css'
const CardFooter = ({ creator }) => {
    const { name, avatar } = creator;

    return (
        <div className={styles.CardFooter}>
            <img src={avatar} alt={`Avatar of ${name}`} />
            <p>
                Creation of <a href="#">{name}</a>
            </p>
        </div>
    )
}

export default CardFooter
