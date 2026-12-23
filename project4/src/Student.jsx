function Student(props){
    return (
       
        <div className="Student">

            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Major: {props.course}</p>
            <p>Student: {props.isstudent ? "Yes" : "No"}</p>
            <p>Fees: {props.isowingfees ? "Owing fees" : "Not Owing fees"}</p>
           
        </div>
        
    )

}

export default Student