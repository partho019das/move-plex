
import './App.css'
import Movelist from './cine/Movelist'
import Footer from './Footer'
import Header from './Header'
import Sideber from './Sideber'

function App() {


  return (
    <>
    <Header></Header>
    <main>
		<div className="container grid lg:grid-cols-[218px_1fr] gap-[3.5rem]">
            <Sideber></Sideber>
            <Movelist></Movelist>
    </div>
    </main>
    <Footer></Footer>
    </>
  )
}

export default App
