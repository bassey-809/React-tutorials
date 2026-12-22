import profilepic from './assets/Daniel.jpeg'
function Card(){
    return(
        <div className="card">
            <img src={profilepic} className="card-picture" alt="A picture of Daniel Bassey"></img>
            <h2 className="card-name">Daniel Bassey</h2>
            <p className="card-description">I love to code for fun </p>

        </div>
    );

}
export default Card