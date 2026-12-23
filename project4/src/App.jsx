import Student from "./Student"
function App() {
  return(
    <>
    <Student name="Bassey" age={30} course="Computer Science" isstudent={false} isowingfees={false}/>
    <Student name="Daniel" age={18} course="Actuarial Science" isstudent={true} isowingfees={false}/>
    <Student name="Kwadwo" age={19} course="Information Technology" isstudent={true} isowingfees={true}/>
    <Student name="Junior" age={21} course="Biological Science" isstudent={true} isowingfees={false}/>
    
    </>


  );

 
 
}

export default App
