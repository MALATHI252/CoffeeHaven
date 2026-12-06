
import { useNavigate} from "react-router-dom";
function Home() {
  const navigate=useNavigate();
  return (
    <section className="hero-section">
  
    <div className="container text-center mt-5">
      <h1>Welcome to Coffee Haven</h1>
      <p>Your one-stop destination for the finest coffee blends.</p>
    <button className="btn btn-warning explore-btn"onClick={()=>navigate('/menu')}>Explore Our Menu</button>
    </div>
        
    </section>
  )
}

export default Home