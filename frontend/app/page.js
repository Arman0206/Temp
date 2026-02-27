'use client'
import React from "react"
import gsap from "gsap"
import { useState, useEffect, useRef } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ResponsiveContainer } from "recharts";
function Page() {
  // references for animation usage
  let input = useRef();
  let output = useRef();
  let welcome_ref = useRef();
  let coverref = useRef();

  // entry animatioon
  useEffect(() => {
    if (welcome_ref.current && coverref.current) {
      let t = gsap.timeline();
      t.to(welcome_ref.current, {
        y: 14,
        opacity: 1,
        duration: 0.5
      })
      t.to(welcome_ref.current, {
        y: 0,
        delay: 1.2,
        opacity: 0,
        duration: 0.8
      })
      t.to(coverref.current, {
        opacity: 0,
        duration: 1,
        delay: -0.2
      })
      t.to(coverref.current, {
        display: "none",
        delay: -0.25
      })
    }
  }, [])

  // states required for management
  let [list, setList] = useState([]);
  let [lang, setLang] = useState("");
  let [score, setScore] = useState(0);
  let [grade, setGrade] = useState("");
  let [complexity, setComplexity] = useState("");
  let [formatted_code, setFormattedCode] = useState("");

  let [codeval, setCodeVal] = useState("");
  let [scorelist, setScoreList] = useState([]);


  async function sendRequest() {
    try {

      let response = fetch("http://localhost:8000/data/solve", {
        method:"POST",
        credentials:"include",
        body:{codeString: codeval}
      })
  
      let data = (await response).json();
      if (response.ok) {
        // move further and FIll all states to
      }
      else {
        alert(data.error || "Something went wrong");
      }
    }catch (err) {
      alert("Server error");
    }
  }
  return (
    <>
      <div id="cover" ref={coverref}><h1 ref={welcome_ref}>welcome</h1></div>
      <div id="main">
        <div id="combine">


          <div id="input_box" ref={input}>
            <h1>paste your code below</h1>
            <div id="texty">
              <textarea
                name="code"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                onChange={(e) => {
                  setCodeVal(e.target.value)
                  
                }}
              ></textarea>
              <div id="arrange">

                <button
                  type="button"
                  id="give_code"
                  onClick={() => {
     
                  }}
                >Submit</button>
              </div>
            </div>
          </div>
          <div id="graph_box" style={{ marginTop: "40px" }}>
            <h2>Score History</h2>
            <ResponsiveContainer width="100%" height={450}>


              <LineChart

                data={scorelist.map((value, index) => ({
                  submission: index + 1,
                  score: value,
                }))}
                margin={{ top: 20, right: 30, left: 40, bottom: 40 }}

              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="submission"
                  label={{
                    value: "SUBMISSION NUMBER",
                    position: "bottom",
                    offset: 10
                  }}
                />
                <YAxis
                  label={{
                    value: "SCORE",
                    angle: -90,
                    position: "left",
                    offset: 10
                  }}
                />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>


        {/* output box */}
        <div id="output_box" ref={output}>
          <h1>Code review</h1>

          <div id="output_fields">
            <h3>language : {lang}</h3>
            <h3>score : {score}</h3>
            <h3>grade : {grade}</h3>
            <h3>complexity : {complexity}</h3>
            <h3>bugs : { }</h3>
            <h3>lint : { }</h3>
            <h3>security : { }</h3>
            <h3>redundancy : { }</h3>
            <h3>suggestions :
            </h3>
            <div id="suggest">



              {list.length === 0 ? (
                <p>No suggestions</p>
              ) : (
                list.map((val, idx) => (
                  <li className="points" key={idx}>{val}</li>
                ))
              )}
            </div>
            <h3>diff : {}</h3>
            <h3>formatted version of code : { }</h3>

            <textarea
              name="code"
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            ></textarea>

            <div id="arrange">
              <button
                type="button"
                id="give_code"
                onClick={() => {
                  setScore(0);

                }}
              >Reset</button>
            </div>
          </div>
        </div>


      </div>
    </>
  )
}

export default Page;