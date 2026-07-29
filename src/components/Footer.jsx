import { FaStar } from "react-icons/fa";
import "../index.css";
import logo from "../assets/puzzle-2.jpg";
import { FaCopyright, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    
  <div className="container border-top mt-5">
    <div className="row">
        <div className="row text-center p-3">
      <p className="mb-0">
        <FaCopyright className="me-1" />
        
        <FaHeart className="text-danger mx-1" />
        for  learners.
    </p>
        </div>
    </div>
  </div>
  );
}

export default Footer;