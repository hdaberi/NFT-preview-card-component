import iconClock from '/src/assets/images/icon-clock.svg'
import iconEthereum from '/src/assets/images/icon-ethereum.svg'

const CardContent = ({ title, description, price, timeLeft }) => {
    return (
        <div>
            <h1><a href="#">{title}</a></h1>
            <p>{description}</p>
            <div>
                <span><img src={iconEthereum} alt="Ethereum icon" /> {price.amount} {price.currency}</span>
                <span><img src={iconClock} alt="Clock icon" /> {timeLeft}</span>
            </div>
        </div>
    )
}

export default CardContent