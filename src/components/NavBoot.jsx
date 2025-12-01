import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './NavBoot.css'

function ColorSchemesExample() {
  return (
    <>
    <div className='navbarBoot'>
      <Navbar>
        <Container>
          <Nav className="me-auto">
            <Nav.Link href="#home"><i class="ri-menu-line"></i>All</Nav.Link>
            <Nav.Link href="#mxplayer" id='player'>MX Player</Nav.Link>
            <Nav.Link href="#sell">Sell</Nav.Link>
            <Nav.Link href="#bestseller">Bestseller</Nav.Link>
            <Nav.Link href="#mobiles">Mobiles</Nav.Link>
            <Nav.Link href="#today'sdeals" id='deals'>Today's Deals</Nav.Link>
            <Nav.Link href="#customerservice" id='cust-ser'>Customer Service</Nav.Link>
            <Nav.Link href="#newreleases" id='new-rel'>New Releases</Nav.Link>
            <NavDropdown title="Prime" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Prime</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#home">Electronics</Nav.Link>
            <Nav.Link href="#features" id='ama-pay'>Amazon Pay</Nav.Link>
            <Nav.Link href="#pricing">Fashion</Nav.Link>
            <Nav.Link href="#home" id='hnk'>Home & Kitchen</Nav.Link>
            <Nav.Link href="#features">Books</Nav.Link>
            <Nav.Link href="#pricing">Computers</Nav.Link>
            <Nav.Link href="#pricing" id='bnpc'>Beauty & Personal Care</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      </div>
    </>
  );
}

export default ColorSchemesExample;