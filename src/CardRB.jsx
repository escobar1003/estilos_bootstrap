
import { Container, Card, Button } from "react-bootstrap"

export default function CardRB(){

    return(

        <Container>

            <Card style={{width:"300px"}}>

                <Card.Img variant="top" src="https://picsum.photos/300/200"></Card.Img>

                <Card.Body>

                    <Card.Title>
                        BOULEVARD
                    </Card.Title>

                    <Card.Text>
                        Bienvenida al boulevard de los sueños rotos, Weigel 🌈
                    </Card.Text>

                    <Button variant="dark">
                        Aceptar
                    </Button>
                </Card.Body>
            </Card>
        </Container>

    )
}