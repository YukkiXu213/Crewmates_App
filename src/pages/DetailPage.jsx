import { useState, useEffect } from 'react'
import supabase from '../Supabase'
import { useParams, useNavigate } from 'react-router-dom'

const COLOR_MAP = {
    Red: '/red.png',
    Blue: '/blue.png',
    Green: '/green.png',
    Purple: '/purple.png',
    Yellow: '/yellow.png',
    Orange: '/orange.png',
    Pink: '/pink.png',
}

const DetailPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [crewmate, setCrewmate] = useState(null)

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
    }, [id])

    if (!crewmate) return <p className="loading">Loading...</p>

    return (
        <div className="detail-page">
            <div className="detail-card">
                <img
                    src={COLOR_MAP[crewmate.color] ?? '/blue.png'}
                    alt={crewmate.color}
                    className="detail-avatar"
                />
                <div className="detail-info">
                    <h2>{crewmate.name}</h2>
                    <div className="detail-badge">{crewmate.role}</div>
                    <div className="detail-stats">
                        <div className="stat-item">
                            <span className="stat-label">Color</span>
                            <span className="stat-value">{crewmate.color}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Speed</span>
                            <span className="stat-value">{crewmate.speed} / 10</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Joined</span>
                            <span className="stat-value">{new Date(crewmate.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                    <button className="btn-edit" onClick={() => navigate(`/crewmate/${crewmate.id}/edit`)}>
                        Edit Crewmate
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DetailPage
