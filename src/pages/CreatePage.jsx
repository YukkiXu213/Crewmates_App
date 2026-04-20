import { useState } from 'react'
import supabase from '../Supabase'
import { useNavigate } from 'react-router-dom'

const ROLES = ["Engineer", "Scientist", "Guardian", "Impostor"]
const COLORS = ["Red", "Blue", "Green", "Purple", "Yellow", "Orange", "Pink"]
const SPEEDS = Array.from({ length: 10 }, (_, i) => i + 1)

const CreatePage = () => {
    const [name, setName] = useState(null)
    const [role, setRole] = useState(null)
    const [color, setColor] = useState(null)
    const [speed, setSpeed] = useState(0)
    const navigate = useNavigate()

    const handleSubmit = async () => {
        const { error } = await supabase
            .from('Crewmates')
            .insert([{ name, role, color, speed }])

        if (error) console.log(error)
        else navigate('/')
    }

    return (
        <div className="form-page">
            <h2 className="form-title">New Crewmate</h2>
            <div className="form-card">
                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="Enter name"
                        value={name ?? ""}
                        onChange={(e) => setName(e.target.value || null)}
                    />
                </div>

                <div className="form-group">
                    <label>Role</label>
                    <select value={role ?? ""} onChange={(e) => setRole(e.target.value)}>
                        <option value="" disabled>Select a role</option>
                        {ROLES.map((r) => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Color</label>
                    <select value={color ?? ""} onChange={(e) => setColor(e.target.value)}>
                        <option value="" disabled>Select a color</option>
                        {COLORS.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Speed</label>
                    <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
                        <option value={0} disabled>Select a speed</option>
                        {SPEEDS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                <button className="btn-primary" onClick={handleSubmit}>Create Crewmate</button>
            </div>
        </div>
    )
}

export default CreatePage
