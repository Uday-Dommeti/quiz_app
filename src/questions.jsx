import { useParams } from "react-router-dom";
import { quizdata } from "./quizdata";
import { useEffect, useState } from "react";

function Questions(){
    let {tech,num}=useParams();
    let currentQs=quizdata.filter((que)=>que.technology == tech)
    let [score,setScore]=useState(0);
    function showScore(){
        let scores=currentQs.filter((qs)=>{
            let res=false;
            let options=document.getElementsByName(qs.id);
            options.forEach((option)=>{
                if(option.checked && option.value== qs.answer){
                    res=true;
                }
            })
            return res;
        })
        setScore(scores.length);
    }
    return <div >
        <h2>Quiz questions</h2>
        <b>Score:{score}/10</b>
        <ol>
            {
                currentQs.map((qs)=>{
                    return <li key={qs.id}><b>{qs.question}</b>
                    {
                        qs.options.map((option,i)=>{
                            return <div key={i} ><label  htmlFor={qs.question + i}  ><input type="radio" name={qs.id} value={option} id={qs.question + i} />{option} </label> </div>
                        })}</li>
                })
            }
        </ol>
        <button onClick={()=>{showScore()}}>Show Score</button>
    </div>
}
export default Questions;