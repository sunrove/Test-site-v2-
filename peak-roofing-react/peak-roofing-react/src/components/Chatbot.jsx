import { useState, useRef, useEffect } from 'react'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: "Hi there! 👋 I'm Peak's assistant. What's your name?", sender: 'bot' }
  ])
  const [input, setInput] = useState('')
  const [step, setStep] = useState('name')
  const [formData, setFormData] = useState({ name: '', phone: '', service: '' })
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const saveLead = (data) => {
    const leads = JSON.parse(localStorage.getItem('peakRoofingLeads') || '[]')
    leads.push({ ...data, timestamp: new Date().toISOString() })
    localStorage.setItem('peakRoofingLeads', JSON.stringify(leads))
    console.log('Lead saved:', data)
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages(prev => [...prev, { text: userMessage, sender: 'user' }])
    setInput('')

    setTimeout(() => {
      if (step === 'name') {
        setFormData(prev => ({ ...prev, name: userMessage }))
        setMessages(prev => [...prev, {
          text: `Nice to meet you, ${userMessage}! 👋 What's your phone number?`,
          sender: 'bot'
        }])
        setStep('phone')
      } else if (step === 'phone') {
        setFormData(prev => ({ ...prev, phone: userMessage }))
        setMessages(prev => [...prev, {
          text: "Great! What service are you interested in? (Roof Replacement, Roof Repair, Storm Damage, or Gutters)",
          sender: 'bot'
        }])
        setStep('service')
      } else if (step === 'service') {
        const finalData = { ...formData, service: userMessage }
        setFormData(finalData)
        setMessages(prev => [...prev, {
          text: `Perfect! I've captured your information:\n\n📝 Name: ${finalData.name}\n📞 Phone: ${finalData.phone}\n🏠 Service: ${userMessage}\n\nOur team will contact you shortly with a free quote! 🎉`,
          sender: 'bot'
        }])
        saveLead(finalData)
        setStep('complete')
        
        setTimeout(() => {
          setMessages([{ text: "Hi there! 👋 I'm Peak's assistant. What's your name?", sender: 'bot' }])
          setStep('name')
          setFormData({ name: '', phone: '', service: '' })
        }, 3000)
      }
    }, 300)
  }

  return (
    <div className="chatbot-widget">
      <button className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>
        💬
      </button>
      {isOpen && (
        <div className="chatbot-window active">
          <div className="chatbot-header">
            <h3>Peak Roofing</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}-message`}>
                <p>{msg.text}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form className="chatbot-input" onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Type your response..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
            />
          </form>
        </div>
      )}
    </div>
  )
}
