import iconClock from '../../src/assets/images/icon-clock.svg'
import iconEthereum from '../../src/assets/images/icon-ethereum.svg'

const CardContent = ({ title, description, price, timeLeft }) => {
    return (
        <div>
            <h1><a href="#">{title}</a></h1>
            <p>{description}</p>
            <div>
                <span>{price.amount} {price.currency}</span>
                <span>{timeLeft}</span>
            </div>
        </div>
    )
}

export default CardContent