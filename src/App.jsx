import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Row, Col } from "react-bootstrap"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuVertical from "./MenuVertical"
import InicioRB from "./InicioRB"
import CardRB from "./CardRB"

function App() {

  return (

    <BrowserRouter>
      <Container fluid>
        <Row>
          <Col md={3}>
            <MenuVertical/>
          </Col>
          <Col md={9} style={{padding:"30px"}}>
            <Routes>
              <Route path="/" element={<InicioRB/>} />

              <Route path="/inicioRB" element={<InicioRB/>} />

              <Route path="/cardRB" element={<CardRB/>} />
            </Routes>
          </Col>
        </Row>
      </Container>
    </BrowserRouter>

  )
}

export default App