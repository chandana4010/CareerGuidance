import React, { useState } from "react";
import "./App.css";

const careers = [
  { name: "Software Engineer", stream: "IT", salary: "₹4–12 LPA", skills: ["Coding", "Problem Solving"] },
  { name: "Doctor", stream: "Medical", salary: "₹5–15 LPA", skills: ["Biology", "Patience"] },
  { name: "Chartered Accountant", stream: "Commerce", salary: "₹5–10 LPA", skills: ["Accounting", "Maths"] },
  { name: "Graphic Designer", stream: "Design", salary: "₹3–8 LPA", skills: ["Creativity", "Design"] },
  { name: "Lawyer", stream: "Arts", salary: "₹4–10 LPA", skills: ["Communication", "Research"] },
  { name: "Mechanical Engineer", stream: "Engineering", salary: "₹4–9 LPA", skills: ["Maths", "Problem Solving"] }
];

const scholarships = [
  { name: "Merit Scholarship", marks: 80, income: 500000, amount: 25000 },
  { name: "Student Support Scholarship", marks: 60, income: 300000, amount: 15000 },
  { name: "Academic Excellence Scholarship", marks: 90, income: 800000, amount: 50000 }
];

const questions = [
  { q: "Which activity do you enjoy most?", a: ["Solving puzzles", "Helping people", "Creating designs", "Managing money"] },
  { q: "Which subject do you prefer?", a: ["Mathematics", "Biology", "Arts", "Commerce"] },
  { q: "What is your strength?", a: ["Logic", "Communication", "Creativity", "Leadership"] },
  { q: "Which work interests you?", a: ["Technology", "Healthcare", "Design", "Business"] },
  { q: "How do you solve problems?", a: ["Analyze", "Discuss", "Imagine", "Calculate"] }
];

const initialSections = [
  "Home", "Aptitude Tests", "Career Explorer", "Courses",
  "Scholarships", "Placements", "Resources", "Counselor Booking",
  "Career Roadmaps", "Smart Tools"
];

export default function App() {
  const [page, setPage] = useState("Home");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState([]);
  const [dark, setDark] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);
  const [marks, setMarks] = useState("");
  const [income, setIncome] = useState("");
  const [salary, setSalary] = useState("");
  const [experience, setExperience] = useState("");
  const [budget, setBudget] = useState({ tuition: "", hostel: "", travel: "", other: "" });
  const [resume, setResume] = useState("");
  const [jobText, setJobText] = useState("");
  const [skill, setSkill] = useState("");
  const [goal, setGoal] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const go = (p) => {
    setPage(p);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSave = (name) => {
    setSaved((old) => old.includes(name) ? old.filter(x => x !== name) : [...old, name]);
  };

  const filtered = careers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.stream.toLowerCase().includes(search.toLowerCase())
  );

  const result = Object.values(answers).filter(x => x !== undefined).length;

  const submitForm = (e) => {
    e.preventDefault();
    setMessage("Submitted successfully! This demo stores no online booking.");
    e.target.reset();
  };

  const toolCards = [
    ["Career Compatibility Detector", "Find careers matching your interests."],
    ["Personality Type Detector", "Explore your personality through questions."],
    ["Skill Gap Detector", "Identify skills to improve for your dream career."],
    ["Resume Quality Checker", "Check basic resume completeness."],
    ["Interview Readiness Checker", "Practice interview preparation."],
    ["Scholarship Eligibility Checker", "Find scholarships matching your inputs."],
    ["Career Salary Calculator", "Estimate an illustrative salary."],
    ["Education Budget Calculator", "Calculate education expenses."],
    ["Fake Job Alert Checker", "Check warning signs in job advertisements."],
    ["Career Roadmap Generator", "Create a basic career action plan."]
  ];

  return (
    <div className={dark ? "app dark" : "app"}>
      <header className="navbar">
        <h2 onClick={() => go("Home")}>Career<span>Path</span></h2>
        <nav>
          {initialSections.map(s => (
            <button key={s} onClick={() => go(s)}>{s}</button>
          ))}
        </nav>
        <button onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
      </header>

      <main>
        {page === "Home" && (
          <>
            <section className="hero">
              <p>YOUR FUTURE STARTS HERE</p>
              <h1>Discover Your Passion.<br />Build Your Future.</h1>
              <p>Explore careers, understand your skills and plan your future with CareerPath.</p>
              <button onClick={() => go("Aptitude Tests")}>Take Aptitude Test</button>
              <button className="secondary" onClick={() => go("Career Explorer")}>Explore Careers</button>
            </section>
            <section className="stats">
              <div><h2>10+</h2><p>Career Tools</p></div>
              <div><h2>50+</h2><p>Career Options</p></div>
              <div><h2>20+</h2><p>Learning Resources</p></div>
            </section>
            <SectionTitle title="Explore CareerPath" />
            <div className="cards">
              {initialSections.slice(1).map(s => <div className="card" key={s}><h3>{s}</h3><button onClick={() => go(s)}>Explore</button></div>)}
            </div>
          </>
        )}

        {page === "Aptitude Tests" && (
          <section className="panel">
            <SectionTitle title="Aptitude & Interest Test" />
            {!quizDone ? <>
              <p>Question {quizIndex + 1} of {questions.length}</p>
              <progress value={quizIndex + 1} max={questions.length} />
              <h3>{questions[quizIndex].q}</h3>
              {questions[quizIndex].a.map((a, i) => (
                <button className={answers[quizIndex] === i ? "selected" : "option"} key={a} onClick={() => setAnswers({...answers, [quizIndex]: i})}>{a}</button>
              ))}
              <div className="actions">
                <button disabled={quizIndex === 0} onClick={() => setQuizIndex(quizIndex - 1)}>Previous</button>
                <button onClick={() => {
                  if (answers[quizIndex] === undefined) return setMessage("Please select an answer.");
                  if (quizIndex === questions.length - 1) setQuizDone(true);
                  else setQuizIndex(quizIndex + 1);
                  setMessage("");
                }}>{quizIndex === questions.length - 1 ? "Finish" : "Next"}</button>
              </div>
              <p>{message}</p>
            </> : <>
              <h2>Your test is completed!</h2>
              <p>Questions answered: {result}/{questions.length}</p>
              <p>Explore your recommended careers in Career Explorer. This is an interest quiz, not a validated aptitude test.</p>
              <button onClick={() => {setQuizDone(false);setQuizIndex(0);setAnswers({});}}>Retake Test</button>
            </>}
          </section>
        )}

        {page === "Career Explorer" && (
          <section>
            <SectionTitle title="Explore Careers" />
            <input placeholder="Search careers or streams..." value={search} onChange={e => setSearch(e.target.value)} />
            <div className="cards">
              {filtered.map(c => <div className="card" key={c.name}>
                <h3>{c.name}</h3><p>Stream: {c.stream}</p>
                <p>Salary estimate: {c.salary}</p><p>Skills: {c.skills.join(", ")}</p>
                <button onClick={() => toggleSave(c.name)}>{saved.includes(c.name) ? "♥ Saved" : "♡ Save Career"}</button>
              </div>)}
            </div>
            <h3>My Saved Careers: {saved.join(", ") || "None yet"}</h3>
          </section>
        )}

        {page === "Courses" && (
          <section><SectionTitle title="Courses" /><div className="cards">
            {["B.Tech Computer Science","MBBS","B.Com","BBA","B.Des","LLB","BCA","B.Sc Data Science"].map(c => <div className="card" key={c}><h3>{c}</h3><p>Explore eligibility and course options.</p></div>)}
          </div></section>
        )}

        {page === "Scholarships" && (
          <section className="panel"><SectionTitle title="Scholarships" />
            {scholarships.map(s => <div className="card" key={s.name}><h3>{s.name}</h3><p>Minimum marks: {s.marks}%</p><p>Income limit: ₹{s.income.toLocaleString("en-IN")}</p><p>Amount: ₹{s.amount.toLocaleString("en-IN")}</p></div>)}
          </section>
        )}

        {page === "Placements" && (
          <section><SectionTitle title="Placement Information" /><div className="cards">
            {["TCS","Infosys","Wipro","Accenture","Google"].map((c,i) => <div className="card" key={c}><h3>{c}</h3><p>Sample average package: ₹{4+i*2} LPA</p></div>)}
          </div></section>
        )}

        {page === "Resources" && (
          <section className="panel"><SectionTitle title="Student Resources" />
            {["Resume writing tips","Interview preparation","Communication skills","Time management","Frequently asked questions"].map(t => <details className="card" key={t}><summary>{t}</summary><p>Practice regularly, prepare carefully and keep learning new skills.</p></details>)}
          </section>
        )}

        {page === "Counselor Booking" && (
          <section className="panel"><SectionTitle title="Book a Counseling Session" />
            <form onSubmit={submitForm}>
              <input required placeholder="Your name" />
              <input required type="email" placeholder="Your email" />
              <input required type="date" min={new Date().toISOString().slice(0,10)} />
              <select required defaultValue=""><option value="" disabled>Select preferred time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
              <textarea placeholder="Your career questions" />
              <button>Submit Booking Request</button>
            </form><p>{message}</p>
          </section>
        )}

        {page === "Career Roadmaps" && (
          <section className="panel"><SectionTitle title="Career Roadmaps" />
            <input placeholder="Enter your dream career" value={goal} onChange={e => setGoal(e.target.value)} />
            <button onClick={() => setMessage(goal ? `Roadmap: Research ${goal} → Choose suitable subjects → Complete qualifications → Build skills → Gain experience → Apply for jobs.` : "Enter a career first.")}>Generate Roadmap</button>
            <p>{message}</p>
          </section>
        )}

        {page === "Smart Tools" && (
          <section><SectionTitle title="10 Smart Career Tools" />
            <div className="cards">
              {toolCards.map(([t,d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p><button onClick={() => go(t)}>Open Tool</button></div>)}
            </div>
          </section>
        )}

        {toolCards.some(([t]) => t === page) && (
          <section className="panel">
            <SectionTitle title={page} />
            {page.includes("Compatibility") || page.includes("Personality") ? <>
              <p>Answer the interest questions in Aptitude Tests to explore your preferences.</p>
              <button onClick={() => go("Aptitude Tests")}>Take Interest Test</button>
            </> : null}

            {page.includes("Skill Gap") && <>
              <p>Enter a target job and skills you already have.</p>
              <input placeholder="Target job (e.g. Software Engineer)" value={goal} onChange={e => setGoal(e.target.value)} />
              <input placeholder="Your current skills (comma separated)" value={skill} onChange={e => setSkill(e.target.value)} />
              <button onClick={() => setMessage("Suggested skills to explore: communication, problem solving, technical knowledge and teamwork. Compare these with a verified job description.")}>Analyze Skills</button>
              <p>{message}</p>
            </>}

            {page.includes("Resume Quality") && <>
              <textarea rows="7" placeholder="Paste your resume text..." value={resume} onChange={e => setResume(e.target.value)} />
              <button onClick={() => setMessage(resume.trim().length > 100 ? "Resume has content. Check contact details, education, skills, projects and work experience." : "Please add more resume details. This is a basic completeness check.")}>Check Resume</button><p>{message}</p>
            </>}

            {page.includes("Interview Readiness") && <>
              <p>Have you prepared your introduction, projects, strengths and career goals?</p>
              <button onClick={() => setMessage("Practice these four areas: self introduction, technical knowledge, projects and communication. This is a preparation checklist, not a validated score.")}>Check Readiness</button><p>{message}</p>
            </>}

            {page.includes("Scholarship Eligibility") && <>
              <input type="number" placeholder="Marks percentage" value={marks} onChange={e => setMarks(e.target.value)} />
              <input type="number" placeholder="Annual family income (₹)" value={income} onChange={e => setIncome(e.target.value)} />
              <button onClick={() => {
                if (marks === "" || income === "" || Number(marks)<0 || Number(marks)>100 || Number(income)<0) return setMessage("Enter valid marks (0–100) and income.");
                const match = scholarships.filter(s => Number(marks)>=s.marks && Number(income)<=s.income);
                setMessage(match.length ? "Potential matches: "+match.map(s=>s.name).join(", ")+". Verify official rules and deadlines." : "No sample matches found.");
              }}>Check Eligibility</button><p>{message}</p>
            </>}

            {page.includes("Salary Calculator") && <>
              <input placeholder="Career / job title" value={goal} onChange={e => setGoal(e.target.value)} />
              <input type="number" placeholder="Years of experience" value={experience} onChange={e => setExperience(e.target.value)} />
              <button onClick={() => setMessage(experience !== "" && Number(experience)>=0 ? "Salary varies widely by location, employer and skills. Check current job listings for a reliable estimate." : "Enter valid experience.")}>Estimate Salary</button><p>{message}</p>
            </>}

            {page.includes("Education Budget") && <>
              {Object.keys(budget).map(k => <input key={k} type="number" placeholder={k+" cost (₹)"} value={budget[k]} onChange={e => setBudget({...budget,[k]:e.target.value})} />)}
              <button onClick={() => {
                const values=Object.values(budget);
                if(values.some(v=>v!=="" && Number(v)<0)) return setMessage("Costs cannot be negative.");
                const total=values.reduce((sum,v)=>sum+Number(v||0),0);
                setMessage("Estimated total budget: ₹"+total.toLocaleString("en-IN"));
              }}>Calculate Budget</button><p>{message}</p>
            </>}

            {page.includes("Fake Job") && <>
              <textarea rows="5" placeholder="Paste job advertisement text..." value={jobText} onChange={e => setJobText(e.target.value)} />
              <button onClick={() => {
                if(!jobText.trim()) return setMessage("Paste a job advertisement first.");
                const flags=["pay registration fee","guaranteed job","pay to apply","otp","bank password","urgent payment"];
                const found=flags.filter(f=>jobText.toLowerCase().includes(f));
                setMessage(found.length ? "Warning signs detected: "+found.join(", ")+". Verify the employer independently." : "No listed warning phrases found. This does not prove the job is genuine.");
              }}>Check Job Alert</button><p>{message}</p>
            </>}

            {page.includes("Roadmap Generator") && <>
              <input placeholder="Enter desired career" value={goal} onChange={e => setGoal(e.target.value)} />
              <button onClick={() => setMessage(goal ? "1. Research the career. 2. Check eligibility. 3. Choose a course. 4. Develop skills. 5. Complete projects. 6. Gain experience. 7. Apply for opportunities." : "Enter a career.")}>Generate Roadmap</button><p>{message}</p>
            </>}
          </section>
        )}
      </main>
      <footer>© 2026 CareerPath | Learn • Explore • Grow</footer>
    </div>
  );
}

function SectionTitle({ title }) {
  return <h2 className="section-title">{title}</h2>;
}