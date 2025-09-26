import { useState,useRef } from "react";

function BodyRef(){
    const[text, setText] = useState("");
    const inputRef = useRef(null);

    const handleOnClick = () => {
        const value = inputRef.current.value;
        setText(value);
    }

    return(
        <>
            <h1>This is Body</h1>
            <input type="text" ref={inputRef}/>
            <p>클릭하면 값이 나옴 : {text}</p>
            <button onClick={handleOnClick}>클릭</button>
        </>
    );
}
export default BodyRef;