import iconView from '../../src/assets/images/icon-view.svg'
const CardImage = ({ cardImage, imageAlt }) => {
    return (
        <a href="#">
            <img src={cardImage} alt={imageAlt} />
           
        </a>
    )
}

export default CardImage