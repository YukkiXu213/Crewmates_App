import { useState, useEffect } from 'react'
import supabase from '../Supabase'
import { useParams, useNavigate } from 'react-router-dom'

const ROLES = ["Engineer", "Scientist", "Guardian", "Impostor"]
const COLORS = ["Red", "Blue", "Green", "Purple", "Yellow", "Orange", "Pink"]
const SPEEDS = Array.from({ length: 10 }, (_, i) => i + 1)

const EditPage = () => {
    const { id } = useParams()
    const [crewmate, setCrewmate] = useState(null)
    const navigate = useNavigate()

    const handleChange = async () => {
        await supabase
            .from('Crewmates')
            .update({ name: crewmate.name, role: crewmate.role, color: crewmate.color, speed: crewmate.speed })
            .eq('id', id)
        navigate(`/crewmate/${id}`)
    }

    const handleDelete = async () => {
        await supabase
            .from('Crewmates')
            .delete()
            .eq('id', id)
        navigate('/')
    }

    useEffect(() => {
        const fetchCrewmateWithID = async () => {
            const { data, error } = await supabase
                .from('Crewmates')
                .select('*')
                .eq('id', id)
                .single()

            if (error) console.log(error)
            else setCrewmate(data)
        }
        fetchCrewmateWithID()
    }, [])

    if (!crewmate) return <p className="loading">Loading...</p>

    return (
        <div className="form-page">
            <h2 className="form-title">Edit Crewmate</h2>
            <div className="form-card">
                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="Enter name"
                        value={crewmate.name}
                        onChange={(e) => setCrewmate({ ...crewmate, name: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label>Role</label>
                    <select value={crewmate.role} onChange={(e) => setCrewmate({ ...crewmate, role: e.target.value })}>
                        <option value="" disabled>Select a role</option>
                        {ROLES.map((r) => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Color</label>
                    <select value={crewmate.color} onChange={(e) => setCrewmate({ ...crewmate, color: e.target.value })}>
                        <option value="" disabled>Select a color</option>
                        {COLORS.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Speed</label>
                    <select value={crewmate.speed} onChange={(e) => setCrewmate({ ...crewmate, speed: Number(e.target.value) })}>
                        <option value={0} disabled>Select a speed</option>
                        {SPEEDS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                <div className="form-actions">
                    <button className="btn-primary" onClick={handleChange}>Save Changes</button>
                    <button className="btn-delete" onClick={handleDelete}>Delete Crewmate</button>
                </div>
            </div>
        </div>
    )
}

export default EditPage
