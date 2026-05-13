import { useState } from 'react'
import './App.css'
import Header from './assets/Component/Header'
import Banner from './assets/Component/Banner'
import Collection from './assets/Component/Collection'
import Login from './assets/Component/Login'
import Footer from './assets/Component/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Banner/>
      <Collection/>
      <Login/>
      <Footer/>
    </>
  )
}

export default App
