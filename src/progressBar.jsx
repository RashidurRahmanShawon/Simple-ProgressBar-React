import react from 'react';
import {useState} from 'react';
export default function ProgressBar(){
    const [progressState, setProgressState] = useState(0); 
    const inscreaseProgress = () =>{
        setProgressState(Math.min(progressState + 2, 100));
    }   
    return(
        <div>
            <h1>Progress Bar</h1>
            <div style = {{ width: '100%', backgroundColor : '#e0e0e0', borderRadius: '4px'}}>
                <div style={
                    {
                        width: `${progressState}%`,
                        backgroundColor : '#007bff',
                        height: '24px',
                        borderRadius: '4px'
                    }
                }>
                </div>
            </div>
            <p>{progressState}% Complete</p>
            <button style={{
                backgroundColor : 'blue',
                width: '10%',
                height: '30px',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '10px'
            }} onClick = {inscreaseProgress}>Increase Progress</button>
        </div>
    )
}