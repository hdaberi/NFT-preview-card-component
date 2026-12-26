import style from './NFTCard.module.css'
const NFTCard = ({ children }) => {
    return (
        <article className={style.NFTCard}>{children}</article>
    )
}

export default NFTCard