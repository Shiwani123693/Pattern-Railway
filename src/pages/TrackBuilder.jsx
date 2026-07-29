import PuzzleGame from "../components/PuzzleGame";
import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

console.log("PuzzleGame:", PuzzleGame);

function TrackBuilder() {

  return <>
   <Navbar />
  <PuzzleGame />
  <Footer/>
   
  </>
  
  
}

export default TrackBuilder;