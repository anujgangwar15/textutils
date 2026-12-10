import React, {useState} from 'react'

export default function About() {

    const [myStyle, setMyStyle] = useState({
        color: 'black',
        backgroundColor: 'white'
    })
    const [btnText, setBtnText] = useState("Enable dark Mode")

    const toggleStyle = () => {
        if(myStyle.color === 'black'){
            setMyStyle({
                color: 'white',
                backgroundColor: 'black',
                border: '1px solid white'
            })
            setBtnText("Enable light Mode")
        }
        else{
            setMyStyle({
                color: 'black',
                backgroundColor: 'white'
            })
            setBtnText("Enable dark Mode")
        }
    }

  return (
    <div className="container" style={myStyle}>
        <h1 className="my-3">About us</h1>
        <div className="accordion">
            <details className="accordion-item" name="accordionExample" style={myStyle} open>
            <summary className="accordion-header">Accordion Item #1</summary>
            <div className="accordion-body">
                <strong>This is the first item’s accordion body.</strong> It is shown by default because the <code>open</code> attribute is present. The native <code>&lt;details&gt;</code> element handles all the show/hide logic without any JavaScript. You can put any HTML content within the <code>.accordion-body</code>.
            </div>
            </details>
            <details className="accordion-item" name="accordionExample" style={myStyle}>
            <summary className="accordion-header">Accordion Item #2</summary>
            <div className="accordion-body">
                <strong>This is the second item’s accordion body.</strong> The <code>name</code> attribute groups this with other accordion items. When you open this item, any other open item in the same group will close automatically.
            </div>
            </details>
            <details className="accordion-item" name="accordionExample" style={myStyle}>
            <summary className="accordion-header">Accordion Item #3</summary>
            <div className="accordion-body">
                <strong>This is the third item’s accordion body.</strong> This exclusive accordion behavior is built into the browser—no Bootstrap JavaScript required. Just use matching <code>name</code> attributes on your <code>&lt;details&gt;</code> elements.
            </div>
            </details>
        </div>
        <div className="container my-3">
            <button onClick={toggleStyle} className="btn btn-primary">{btnText}</button> 
        </div>
    </div>
  )
}
