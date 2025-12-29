import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PrimaLabsWebsite from './components/PrimaLabsWebsite'
import Privacy from './components/Privacy'
import Terms from './components/Terms'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PrimaLabsWebsite />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </Router>
  )
}

export default App

