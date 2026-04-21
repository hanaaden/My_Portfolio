import Contact  from "../components /Contact"
import About from "../components /About"
import Hero from "../components /Hero"
import TechStack from "../components /TechStack"
import Navbar from "../layout/Navbar"
import Roles from "../components /Roles"
import Projects from "../components /Projects"

function Home() {
  return (
    <div>
        <Navbar/>
<Hero/>
<About/>
<TechStack/>
<Projects/>
<Roles/>
<Contact/>
    </div>
  )
}

export default Home
