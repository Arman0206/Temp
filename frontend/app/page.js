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
  let loadref = useRef();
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
  let [suggestions, setSuggestions] = useState([]);
  let [lang, setLang] = useState("");
  let [score, setScore] = useState(0);
  let [grade, setGrade] = useState("");
  let [complexity, setComplexity] = useState("");
  let [formatted_code, setFormattedCode] = useState("");
  let [bugs, setBugs] = useState([]);
  let [codeval, setCodeVal] = useState("");
  let [redundant, setRedundant] = useState([]);
  let [security, setSecurity] = useState([]);
  let [scorelist, setScoreList] = useState([]);
  let [lint, setLint] = useState([]);
  let [diff, setDiff] = useState("");
  // loading animation 
// async function sendRequest() {
//   try {
//     // simulate API delay
//     await new Promise(res => setTimeout(res, 600));

//     const randomScore = Math.floor(Math.random() * 100);

//     const fakeData = {
//       report: {
//         language: ["Python", "JavaScript", "C++"][Math.floor(Math.random()*3)],
//         score: randomScore,
//         grade: randomScore > 85 ? "A" : randomScore > 70 ? "B" : randomScore > 50 ? "C" : "D",
//         formatted: codeval
//           .split("\n")
//           .map(line => line.trim())
//           .join("\n"),

//         complexity: ["O(n)", "O(n log n)", "O(n²)", "O(1)"][Math.floor(Math.random()*4)],

//         bugs: Math.random() > 0.5
//           ? ["Possible null reference", "Off-by-one error"]
//           : [],

//         lint: Math.random() > 0.5
//           ? ["Unused variable detected", "Missing semicolon"]
//           : [],

//         security: Math.random() > 0.6
//           ? ["User input not sanitized"]
//           : [],

//         redundancy: Math.random() > 0.5
//           ? ["Duplicate loop detected"]
//           : [],

//         suggestions: [
//           { line: 3, fix: "Use const instead of let" },
//           { line: 7, fix: "Extract function for readability" }
//         ].slice(0, Math.floor(Math.random() * 3)),

//         diff: Math.random() > 0.5
//           ? "+ Added validation\n- Removed redundant variable"
//           : "No major changes"
//       }
//     };

//     const data = fakeData;

//     // fill states
//     setLang(data.report.language);
//     setScore(data.report.score);
//     setGrade(data.report.grade);
//     setFormattedCode(data.report.formatted);
//     setBugs(data.report.bugs);
//     setLint(data.report.lint);
//     setSecurity(data.report.security);
//     setComplexity(data.report.complexity);
//     setRedundant(data.report.redundancy);
//     setSuggestions(data.report.suggestions);
//     setDiff(data.report.diff);

//     // update graph
//     setScoreList(prev => [...prev, data.report.score]);

//   } catch (err) {
//     alert("Mock error");
//   }
// }
async function sendRequest() {
  try {
    
    if (loadref.current) {
      gsap.set(loadref.current, { display: "flex" });

      gsap.fromTo(
        loadref.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }

    
    const response = await fetch("http://localhost:8000/data/solve", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ codeString: codeval })
    });

    const data = await response.json();

    if (response.ok) {
      setLang(data.report.language);
      setScore(data.report.score);
      setGrade(data.report.grade);
      setFormattedCode(data.report.formatted);
      setBugs(data.report.bugs);
      setLint(data.report.lint);
      setSecurity(data.report.security);
      setComplexity(data.report.complexity);
      setRedundant(data.report.redundancy);
      setSuggestions(data.report.suggestions);
      setDiff(data.report.diff);
      setScoreList(prev => [...prev, data.report.score]);
    } else {
      alert(data.error || "Something went wrong");
    }

  } catch (err) {
    alert("Server error");
  } finally {

    
    if (loadref.current) {
      gsap.to(loadref.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(loadref.current, { display: "none" });
        }
      });
    }

  }
}
  return (
    <>
      <div id="loader" ref={loadref}>
        <div id="circle"></div>
      </div>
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
              <h3>diff : {diff}</h3>
            <h3>bugs : </h3>
            <div className="suggest">



              {bugs.length === 0 ? (
                <p>No Bugs</p>
              ) : (
                bugs.map((val, idx) => (
                  <li className="points" key={idx}>{val}</li>
                ))
              )}
            </div>
            <h3>lint :</h3>
            <div className="suggest">



              {lint.length === 0 ? (
                <p>No lint issues found</p>
              ) : (
                lint.map((val, idx) => (
                  <li className="points" key={idx}>{val}</li>
                ))
              )}
            </div>
            <h3>security : </h3>
            <div className="suggest">


            {security.length === 0 ? (
                <p>No Security issues</p>
              ) : (
                security.map((val, idx) => (
                  <li className="points" key={idx}>{val}</li>
                ))
              )}
            </div>
            <h3>redundancy : </h3>
            <div className="suggest">

            {redundant.length === 0 ? (
                <p>No Redundancy</p>
              ) : (
                redundant.map((val, idx) => (
                  <li className="points" key={idx}>{val}</li>
                ))
              )}
            </div>
            <h3>suggestions :
            </h3>
            <div className="suggest">



              {suggestions.length === 0 ? (
                <p>No suggestions</p>
              ) : (
                suggestions.map((val, idx) => (
                  <li className="points" key={idx}>Line : {val.line}, Fix : {val.fix}</li>
                ))
              )}
            </div>
            <h3>formatted version of code : </h3>

            <textarea
              name="code"
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              value={formatted_code}
              onChange={e => setFormattedCode(e.target.value)} 
            ></textarea>

            {/* <div id="arrange">
              <button
                type="button"
                id="give_code"
                onClick={() => {
                  setScore(0);

                }}
              >Reset</button>
            </div> */}
          </div>
        </div>


      </div>
    </>
  )
}

export default Page;