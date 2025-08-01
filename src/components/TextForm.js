import React, {useState} from 'react'

export default function TextForm(props) {
  const handleUpClick=()=>
    {
      // console.log("UperCase clicked" + text);
      let newText = text.toUpperCase();
      // setText("You have clicked on handleUp click");
      setText(newText);
      props.showAlert('Text is converted to upperCase','success');
    }
    const handleLoClick=()=>
      {
        // console.log("UperCase clicked" + text);
        let newText = text.toLowerCase();
        // setText("You have clicked on handleUp click");
        setText(newText);
        props.showAlert('text is converted to lowerCase','success');
      }
      const handleRemove=()=>
        {
          setText('');
          props.showAlert('Text is cleared','danger');
        }
        const duplicateText=()=>
        {
          let newText = text.repeat(2);
          setText(newText);
          props.showAlert('Text is duplicated','warning');
        }

        const replace=()=>
        {
          let dummy = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis ducimus laborum nisi consectetur? Excepturi impedit libero voluptates voluptatibus ab. Autem quam nihil, doloremque culpa ab illo corporis aliquid nobis error quisquam fugiat, praesentium dignissimos? Minus perspiciatis blanditiis asperiores quidem ex totam suscipit voluptate ducimus nisi, vero cumque dolor natus nam." 
          let newText = text.replace(text,dummy);
          setText(newText);
          props.showAlert('Dummy text is generated','success');
        }

        const addFullstop=()=>
          {
            let newText = text.concat('.');
            setText(newText);
            props.showAlert('Full stop is added at end','success');
          }

          const removeSpaces=()=>
            {
              let newText = text.split(/[  ]+/);
              setText(newText.join(" "));
              props.showAlert('Extra spaces removed','success');
            }
    const handleOnChange=(event)=>
      {
        // console.log("OnChange clicked");
        setText(event.target.value)
      }

      const handleCopy=()=>
        {
          navigator.clipboard.writeText(text);
          props.showAlert('Text is copied to clip board','success');
        }
  const [text,setText] = useState(''); 
  return (
    <>
    <div className='container' style={{color:props.mode==='light'?'black':'white'}}>
        <h1 className='mb-3'>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} style={{backgroundColor:props.mode==='light'?'white':'#032544',color:props.mode==='light'?'black':'white'}} onChange={handleOnChange} id="mybox" rows="8"></textarea>
        </div>
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>Convert to LowerCase</button>
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert to UpperCase</button>
        <hr />
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleCopy}>Copy text</button>
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleRemove}>Remove text</button>
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={duplicateText}>Duplicate text</button>
        <hr />
        <button style={{border:'3px solid black'}} className="btn btn-primary my-2 px-2 mx-2" onClick={replace}>Generate Dummy text</button>
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={addFullstop}>Add full stop at end</button>
        <button style={{border:'3px solid black'}} disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={removeSpaces}>Remove extra blank spaces</button>
    </div>
    <div className="container my-2"  style={{color:props.mode==='light'?'black':'white'}}>
      <h2>Your text summary</h2>
      <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes reading time for slow reader</p>
      <h2>Preview</h2>
      <p>{text.length>0 ? text:"Nothing to preview!"}</p>
    </div>
    </>
  )
}