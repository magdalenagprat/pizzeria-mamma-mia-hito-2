import './Navbar.css'

const Navbar = () => {
    const total = 25000;
    const token = false;

    return (
        <nav>
            <div className='left-section'>
                <h5>Pizzería Mamma Mia!</h5>
                <div className='buttons'>
                    <button>🍕Home</button>
                    {token ? (
                        <>
                            <button>🔓Profile</button>
                            <button>🔒Logout</button>
                        </>
                    ) : (
                        <>
                            <button>🔐Login</button>
                            <button>🔐Register</button>
                        </>
                    )
                    }
                </div>
            </div>

            <button className='total-button'>🛒Total ${total.toLocaleString("es-CL")}</button>
        </nav>
    )
}

export default Navbar