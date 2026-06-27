import robotProfileImage from '../assets/robot.png';
import userProfileImage from '../assets/user.png';

export function ChatMessage(props){
  const message=props.message;
  const sender=props.sender;
  /*if(sender==='user'){
    return(
      <div> 
      {message}
      <img src="user.png" width="50" />
    </div>
    );
  }*/
    return(
      <div className={sender}>
      {sender==='robot' && <img src={robotProfileImage} className="profile-pic" />}
      <div className="text-message">{message}</div>
      {sender==='user' && <img src={userProfileImage} className="profile-pic" />}
    </div>
    );
          
}