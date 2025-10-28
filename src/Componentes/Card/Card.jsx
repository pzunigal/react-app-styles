// import "./styles.css"
//import styles from "./Card.module.css"
//import styles from "./Card.module.sass"
//import styles from "./Card.module.scss"

const Card = () => {

    const textStyles = {
        color: "blue",
        fontSize: "2rem",
        textAlign: "center",
    }

    return (
        <div style={textStyles}>
            Soy una Card !
        </div>
    )

}

export default Card;