import iconClock from '../assets/images/icon-clock.svg'
import iconEthereum from '../assets/images/icon-ethereum.svg'
import style from './CardContent.module.css'

const CardContent = ({ title, description, price, timeLeft }) => {
    return (
        <div className={style.CardContent}>
            <h1 className={style.CardTitle}><a href="#">{title}</a></h1>
            <p className={style.CardDescription}>{description}</p>
            <div className={style.CardDetails}>
                <span className={style.CardPrice}><img src={iconEthereum} alt="" /> {price.amount} {price.currency}</span>
                <span className={style.CardTime}><img src={iconClock} alt="" /> {timeLeft}</span>
            </div>
        </div>
    )
}

export default CardContent