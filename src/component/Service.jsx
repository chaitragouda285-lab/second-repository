import React from 'react'
import "./Service.css";
import simple from "../assets/simple.jpeg";
import butterfly from "../assets/butterfly.jpeg";
import straighting from "../assets/straighting.jpeg";
import layer from "../assets/layer.jpeg";

function Service() {
  return (
    <div>
    <div className="main">
      <h1 className="main-title">Our Services</h1>
      <p className="subtitle">Explore our wide range of beauty treatments desighned to make you look and feel<br></br>your best.
        <br></br>
      </p>
      <div className="buttons">
        <button className="btn">ALL</button>
        <button className="btn-color">HAIR</button>
        <button className="btn">SKIN</button>
        <button className="btn">NAILS</button>
        <button className="btn">MAKEUP</button>
        <button className="btn">THREADING</button>
        <button className="btn">MEHANDI</button>
        <button className="btn">SAREEWRAPPING</button>
      </div>
      <div className="cards">
        <div className="card">
          <button className="button1">HAIR</button>
          <img src={simple}/>
          <div className="content">
            <div className="title">Simple Hairstyle</div>
            <div className="price">₹400</div>  
            <div className="desc">A classic and elegant hairstyle perfect for daily wear or casual events,giving a neat and polished look.</div>
            <p></p>
          </div>
        </div>
        <div className="card">
          <button className="button1">HAIR</button>
          <img src={butterfly}/>
          <div className="content">
            <div className="title">Butterfly Haircut</div>
            <div className="price">₹250</div>
            <div className="desc">A stylish butterfly haircut that adds volume and movement,layered look that frames the face beautifully.</div>
          </div>
        </div>
        <div className="card">
          <button className="button1">HAIR</button>
          <img src={straighting}/>
          <div className="content">
            <div className="title">Hair Straightening</div>
            <div className="price">₹500</div>
            <div className="desc">Temporarily or permnently straightens the hair by applying heat to the hair shaft.</div>
          </div>
        </div>
        <div className="card">
          <button className="button1">HAIR</button>
          <img src={layer}/>
          <div className="content">
            <div className="title">Layer haircut</div>
            <div className="price">₹500</div>
            <div className="desc">A trendy layered haircut that adds texture and movement for a stylish look.</div>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}

export default Service
