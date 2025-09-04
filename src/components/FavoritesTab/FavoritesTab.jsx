import CardsContainer from "../CardsContainer/CardsContainer"

function FavoritesTab({favorites, onOpenDetails}) {
	return (
		<>
			<CardsContainer movies={favorites} onOpenDetails={onOpenDetails}/>
		</>
	)
}

export default FavoritesTab