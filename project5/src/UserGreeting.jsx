function UserGreeting(props){

    const WelcomeMessage =  <h2 className="Welcome-message">Hello {props.username}, you are logged in :) </h2>

    const loginPrompt = <h2 className="login-prompt">Hello {props.username} you not log in :( please log in</h2>

    return(

        props.isloggedin ? WelcomeMessage : loginPrompt

    );
   

}
export default UserGreeting