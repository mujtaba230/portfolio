import { useState } from 'react'

const steps = [
  { msg: "Hey! I'm the AI Bot. Ready to connect you with a Full Stack AI Engineer. Let's go 👇", type: 'start' },
  { msg: "Great! What's your name?", type: 'input', ph: 'Your name...', k: 'name' },
  { msg: (d) => `Nice to meet you, ${d.name}! What kind of collaboration?`, type: 'choices', choices: ['Full-time Role','Contract','Consulting','Partnership'], k: 'type' },
  { msg: 'What tech area or project?', type: 'choices', choices: ['AI/ML Integration','Backend / APIs','Data Pipeline','Cloud Infra','Full-Stack Web App'], k: 'stack' },
  { msg: 'Budget range?', type: 'choices', choices: ['Flexible','< $5k','$5k–$20k','$20k+'], k: 'budget' },
  { msg: 'Any extra context? (optional)', type: 'input', ph: 'Drop a note...', k: 'note' },
  { msg: (d) => `🙌 Thanks, ${d.name}! Got your details — will follow up soon. Let's build something great! ✌️`, type: 'final' },
]

export default function Contact() {
  const [currentStep, setCurrentStep] = useState(0)
  const [data, setData] = useState({})
  const [messages, setMessages] = useState([{ text: steps[0].msg, isBot: true }])
  const [inputVal, setInputVal] = useState('')

  const proceed = (nextStep, dataUpdate = {}) => {
    const newData = { ...data, ...dataUpdate }
    setData(newData)
    const step = steps[nextStep]
    const msg = typeof step.msg === 'function' ? step.msg(newData) : step.msg
    setMessages(prev => [...prev, { text: msg, isBot: true }])
    setCurrentStep(nextStep)
    setInputVal('')
  }

  const handleChoice = (choice, k, nextStep) => {
    setMessages(prev => [...prev, { text: choice, isBot: false }])
    setTimeout(() => proceed(nextStep, { [k]: choice }), 350)
  }

  const handleInput = (k, nextStep) => {
    if (!inputVal.trim()) return
    setMessages(prev => [...prev, { text: inputVal, isBot: false }])
    setTimeout(() => proceed(nextStep, { [k]: inputVal }), 350)
  }

  const currentS = steps[currentStep]

  return (
    <section id="contact">
      <div style={{ position:'absolute', top:'20%', left:'-10%', width:500, height:500,
        background:'radial-gradient(circle,rgba(200,245,58,.07) 0%,transparent 70%)', pointerEvents:'none' }} />

      <div className="ct-inner">
        <div className="ct-to rv">TO: HIRING MANAGER / COLLABORATOR</div>
        <h2 className="ct-h rv">
          LET'S<br />TALK<br />
          <div className="ct-email">
            IDEAS
            <span className="ct-em">mujtabasyed486@gmail.com</span>
            <a href="https://www.linkedin.com/in/syed-mujtaba-" target="_blank" rel="noreferrer" className="ct-em" style={{ display: 'block', textDecoration: 'none', marginTop: 8 }}>LinkedIn Profile ↗</a>
          </div>
        </h2>

        <div className="bot-win rv">
          <div className="bot-bar">
            <div className="bot-dots">
              <div className="bd" /><div className="bd" /><div className="bd" />
            </div>
            <div className="bot-tit">AI Bot v1.0 — Contact Assistant</div>
          </div>

          <div className="bot-body">
            {messages.map((m, i) => (
              <div key={i} className="b-msg show"
                style={{ marginLeft: m.isBot ? 0 : 'auto', background: m.isBot ? 'var(--mid)' : 'rgba(200,245,58,.12)', borderRadius: m.isBot ? '4px 14px 14px 14px' : '14px 4px 14px 14px' }}>
                {m.text}
              </div>
            ))}

            {/* Current step controls */}
            {currentStep === 0 && (
              <div className="b-choices">
                <button className="b-choice" onClick={() => proceed(1)}>Let's go →</button>
              </div>
            )}

            {currentS?.type === 'input' && currentStep > 0 && currentStep < steps.length - 1 && (
              <div className="b-irow">
                <input className="b-inp" placeholder={currentS.ph} value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleInput(currentS.k, currentStep + 1)} />
                <button className="b-sub" onClick={() => handleInput(currentS.k, currentStep + 1)}>Enter →</button>
              </div>
            )}

            {currentS?.type === 'choices' && (
              <div className="b-choices">
                {currentS.choices.map(c => (
                  <button key={c} className="b-choice" onClick={() => handleChoice(c, currentS.k, currentStep + 1)}>{c}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
