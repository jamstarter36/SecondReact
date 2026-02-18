// this lesson is to put a current value in a variable (credits) and display/render it. upon clicking set the current value to 0 to appear that the credits are used

import { useState } from "react";
export const UserDashboard=({isPremium})=>{
    const [credits, setCredits]=useState(100);
    if(isPremium=(true)){
        return(
         <div>
            <p>You have: {credits} credits</p>
            <button onClick={()=>setCredits(0)}>Spend all credits</button>
        </div>
        );
    }
    return(
       <div>Upgrade to premium to see credits</div>
    )

};