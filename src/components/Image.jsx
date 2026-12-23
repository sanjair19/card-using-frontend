import "../style.css"

const Image = () => {
  return (
    <div>
        <img className ='img' src="https://i.pinimg.com/736x/7a/af/8d/7aaf8d3b01c50adbc079a8e131d703d8.jpg" alt=""/>
         <div className='extra'>
          <img  className='img1' src="https://i.pinimg.com/736x/79/2f/e8/792fe808f6fee873d165bba730b34348.jpg" alt=""/>
        </div>
        <div className="content">
            <div className="text">
                <h1>Winter is Coming</h1>
            </div>
            <div className="button">
                <button className='btn'>Click to War</button>
            </div>
           
        </div>
    </div>  
  )
}

export default Image