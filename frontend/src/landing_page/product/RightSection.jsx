function RightSection({productName, productDescription, learnMore, imageURL}) {
    return ( 
       <div className="container mt-5">
        <div className="row">
        
        <div className="col-6 p-5 mt-5 ">
          <h1 className="">{productName}</h1>
          <p>{productDescription}</p>
           <div className="mt-5">
            <a href={learnMore} style={{ textDecoration: "none" }}> Learn More  <i class="fa-solid fa-arrow-right"></i> </a>
          </div>
        </div>

        <div className="col-6 ">
          <img src={imageURL} alt="" />
        </div>
      </div>
    </div>
    );
}

export default RightSection;