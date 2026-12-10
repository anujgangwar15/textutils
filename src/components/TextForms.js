import React, {useState} from 'react'

export default function TextForms(props) {
const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to uppercase!", "Success")
}

const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to lowercase!", "Success")
}

const handleReplaceClick = () => {
    let replaceWord = prompt("Enter the word you want to replace:");
    
    // No quotes around replaceWord!
    if (replaceWord !== null && replaceWord !== "") {
      let newWord = prompt("Enter new word");
      
      if (newWord !== null) {
        // The split-join method works safely on every browser
        let newText = text.split(replaceWord).join(newWord); 
        setText(newText);
        props.showAlert("Word replaced!", "Success");
        props.showAlert("Replacement complete!", "Success")
      }
    }
  };

  const handleClearClick = () => {
    let newText = '';
    setText(newText);
    props.showAlert("Text cleared!", "Success");
}

// TYPING FUNCTION 
const handleOnChange = (event) => {
    let newText = text.toUpperCase();
    setText(event.target.value);
}

  const [text, setText] = useState("Enter text here");
  return (
    <>
        <div className="container" style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
            <h1>{props.heading}</h1>
            <div className="form-field">
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark' ? '#343a40' : 'white', color: props.mode === 'dark' ? 'white' : '#042743'}} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary my-3 mx-1" onClick={handleUpClick}>Convert to Uppercase</button>
            <button className="btn btn-primary my-3 mx-1" onClick={handleLowClick}>Convert to Lowercase</button>
            <button className="btn btn-primary my-3 mx-1" onClick={handleReplaceClick}>Replace word</button>
            <button className="btn btn-primary my-3 mx-1" onClick={handleClearClick}>Clear text</button>
        </div>
        <div className="container my-3" style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
            <h2>Your text summary</h2>
            <p>{text.split(" ").length} words and {text.length} characters</p>
            <p>{0.008 * text.split(" ").length} Minutes read</p>
            <h2>Preview</h2>
            <p>{text.length>0?text:"Enter something to preview it here. "}</p>
        </div>
    </>
  )
}
