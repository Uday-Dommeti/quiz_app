import { useRef } from "react";
import { useNavigate } from "react-router-dom";

function QuizSelection(){
    var navigate=useNavigate();
    var tref=useRef();
    var dref=useRef();
    return <div className="qsdiv">
        <h2>Setup Quiz</h2>
        <div>
            <b>Number of Questions</b>
            <br />
            <input type="number" name="numofQuestions" className="textdiv" defaultValue={10} ref={tref}/>
        </div>
        <div>
            <b>Category</b>
            <br />
            <select name="category" id="" className="textdiv" ref={dref}>
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
                <option value="JavaScript">JavaScript</option>
            </select>
        </div>
        <div>
            <button onClick={()=>{navigate(`/quiz/${dref.current.value}/${tref.current.value}`)}} className="btndiv">Start</button>
        </div>
    </div>
}
export default QuizSelection;