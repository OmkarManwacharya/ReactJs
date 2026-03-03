    import React, {useState} from 'react'

    export default function TextForm(props) {
        const handleUpperCase = () => {
            // console.log("Converted to Upper Case" + text)
            let newText = text.toUpperCase();
            setText(newText)
        }
        const handleLowerCase = () => {
            // console.log("Converted to Lower Case" + text)
            let newText = text.toLowerCase();
            setText(newText)
        }
        const handleOnChange = (event) => {
            // console.log("change")
            setText(event.target.value )
        }
        
        const [text, setText] = useState('Enter text here');
    return (
        <>
        <div>
            <h1>{props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value= {text} onChange={handleOnChange} id="textbox" rows="8"></textarea>
            </div>
                <button className="btn btn-primary" onClick={handleUpperCase}>Convert to Uppercase</button>
                
                <button className="btn btn-primary" onClick={handleLowerCase}>Convert to Lowercase</button>
        </div>
        
        </>
    )
    }
