import CardContent from "./components/CardContent"
import CardFooter from "./components/CardFooter"
import CardImage from "./components/CardImage"
import NFTCard from "./components/NFTCard"
import nftImage from "./assets/images/image-equilibrium.jpg"
import avatarImage from "./assets/images/image-avatar.png"
const nftCard = {
    title: "Equilibrium #3429",
    description: "Our Equilibrium collection promotes balance and calm.",
    cardImage: nftImage,
    price: {
        amount: 0.041,
        currency: "ETH"
    },
    timeLeft: "3 days left",
    creator: {
        name: "Jules Wyvern",
        avatar: avatarImage
    }
};
const App = () => {
    const { title, description, cardImage, price, timeLeft, creator } = nftCard;
    return (
        <main>
            <NFTCard >
                <CardImage cardImage={cardImage} imageAlt={title} />
                <CardContent title={title} description={description} price={price} timeLeft={timeLeft} />
                <CardFooter creator={creator} />
            </NFTCard>

        </main>
    )

}

export default App