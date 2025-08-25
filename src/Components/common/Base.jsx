import { Footer, Navbar } from "flowbite-react";
import { Link } from 'react-router-dom'; 

export function Base({children}) {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Fixed Header */}
            <Navbar fluid rounded className="fixed top-0 left-0 w-full z-50">
                <Navbar.Brand as={Link} href="Google.com">
                    <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
                    <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Flowbite React</span>
                </Navbar.Brand>
                <Navbar.Toggle />
                <Navbar.Collapse>
                    <Navbar.Link href="#" active>
                        Home
                    </Navbar.Link>
                    <Navbar.Link as={Link} href="#">
                        About
                    </Navbar.Link>
                    <Navbar.Link href="#">Services</Navbar.Link>
                    <Navbar.Link href="#">Pricing</Navbar.Link>
                    <Navbar.Link href="#">Contact</Navbar.Link>
                </Navbar.Collapse>
            </Navbar>
            <Footer.Divider />
            {/* Scrollable Content Section */}
            <div className="flex-grow mt-16">
                
                {children}
            </div>

            {/* Fixed Footer */}
            <Footer container className="mt-auto">
                <div className="w-full text-center">
                    <Footer.Copyright href="#" by="Flowbite™" year={2022} className="text-sm font-light" />
                </div>
            </Footer>
        </div>
    );
}
