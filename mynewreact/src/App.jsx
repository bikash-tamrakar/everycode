import "./App.css"



const App=()=>{
  return(
    <>
   
 <header>
        <h1>My Simple Website</h1>
        <nav>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
        </nav>
    </header>

    <section className="hero">
        <h2>Welcome!</h2>
        <p>This is a clean and simple HTML & CSS design.</p>
        <button>Learn More</button>
    </section>

    <section className="card">
        <h3>Simple Card Title</h3>
        <p>This is a simple card layout that you can reuse anywhere.</p>
    </section>

    <footer>
        <p>© 2025 Simple Design</p>
    </footer>

    </>
  )
}

export default App