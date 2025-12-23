import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();
    function gta(){
        navigate('/about')
    }

  return (
    <>
    <section>
        <h1>Home page</h1>
        <button onClick={gta}>go to about</button>
    </section>
      
    </>
  )
}
export default Home