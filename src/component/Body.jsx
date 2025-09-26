import { useState} from "react";

function Body(){
    const[text, setText] = useState("");
    const[text2, setText2] = useState("");

    const handleOnClick = () => {
        setText2(text);
    }

    const handleOnChange = (e1) => {
        setText(e1.target.value);
        console.log(text)
    }

    return(
        <>
            <h1>This is Body</h1>
            <input type="text" value={text} onChange={handleOnChange}/>
            <p>클릭하면 값이 나옴 : {text2}</p>
            <button onClick={handleOnClick}>클릭</button>
        </>
    );
}
export default Body;