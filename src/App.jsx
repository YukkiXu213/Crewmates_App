import { Routes, Route } from 'react-router-dom'
import './App.css'
import SummaryPage from './pages/SummaryPage'
import CreatePage from './pages/CreatePage'
import DetailPage from './pages/DetailPage'
import EditPage from './pages/EditPage'
import NavBar from './components/NavBar'


function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<SummaryPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/crewmate/:id" element={<DetailPage />} />
        <Route path="/crewmate/:id/edit" element={<EditPage />} />
      </Routes>
    </>
  )
}

export default App
