import iconView from '../assets/images/icon-view.svg'
import style from './CardImage.module.css'

const CardImage = ({ cardImage, imageAlt }) => {
    return (
        <a href="#" className={style.ImageLink}>
            <img src={cardImage} alt={imageAlt} className={style.CardImage}/>
            <img src={iconView} alt="" className={style.IconView}/>
        </a>
    )
}

export default CardImage