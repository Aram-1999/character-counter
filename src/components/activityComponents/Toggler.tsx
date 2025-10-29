import { useState } from "react";

function Toggler () {
    const [isOn, setIsON] = useState(false);
    
    return (
        <div>
            <button onClick={() => setIsON(i=> !i)}>Toggle Status</button>
            <h3>Status {isOn ? 'ON' : 'OFF'}</h3>
            {isOn && <p style={{padding: '5px', backgroundColor: '#9FC97D', width: "fit-content", margin: '0 auto'}}>This content is only visible when the status is ON</p>}
        </div>
    )
}

export default Toggler;