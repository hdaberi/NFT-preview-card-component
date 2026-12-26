import CardContent from "./components/CardContent"
import CardFooter from "./components/CardFooter"
import CardImage from "./components/CardImage"
import NFTCard from "./components/NFTCard"
const nftCard = {
    title: "Equilibrium #3429",
    description: "Our Equilibrium collection promotes balance and calm.",
    cardImage: "../src/assets/images/image-equilibrium.jpg",
    price: {
        amount: 0.041,
        currency: "ETH"
    },
    timeLeft: "3 days left",
    creator: {
        name: "Jules Wyvern",
        avatar: "../src/assets/images/image-avatar.png"
    }
};
const App = () => {

    return (

        <NFTCard >
            <CardImage cardImage={nftCard.cardImage} imageAlt={nftCard.title}/>
            <CardContent nftCard={nftCard} />
            <CardFooter creator={nftCard.creator} />
        </NFTCard>


    )

}

export default App