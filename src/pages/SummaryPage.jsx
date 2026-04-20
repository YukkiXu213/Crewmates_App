import { useState, useEffect } from 'react'
import supabase from '../Supabase'
import { useNavigate } from 'react-router-dom'

const COLOR_MAP = {
    Red: '/red.png',
    Blue: '/blue.png',
    Green: '/green.png',
    Purple: '/purple.png',
    Yellow: '/yellow.png',
    Orange: '/orange.png',
    Pink: '/pink.png',
}

const SummaryPage = () => {
    const navigate = useNavigate()
    const [allCrewmates, setAllCrewmates] = useState([])

    useEffect(() => {
        const fetchCrewmates = async () => {
            const { data, error } = await supabase
                .from('Crewmates')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) console.log(error)
            else setAllCrewmates(data)
        }
        fetchCrewmates()
    }, [])

    return (
        <div className="summary-page">
            {/* Hero decoration */}
            <div className="homepage-hero">
                <img src="/homepage-galaxy.png" alt="" className="deco deco-galaxy" />
                <img src="/homepage-spaceship.png" alt="" className="deco deco-ship" />
                <img src="/homepage-meteor.png" alt="" className="deco deco-meteor" />
                <img src="/home-page-astronaut.png" alt="" className="deco deco-astronaut" />
                <img src="/homepage-alien.png" alt="" className="deco deco-alien" />
                <img src="/homepage-space-station.png" alt="" className="deco deco-station" />
                <h1 className="homepage-title">Your Crew</h1>
            </div>

            {/* Crewmate list */}
            <div className="crewmate-grid">
                {allCrewmates.length === 0 && (
                    <p className="empty-state">No crewmates yet. Add one!</p>
                )}
                {allCrewmates.map(mate => (
                    <div
                        key={mate.id}
                        className="crewmate-card"
                        onClick={() => navigate(`/crewmate/${mate.id}`)}
                    >
                        <img
                            src={COLOR_MAP[mate.color] ?? '/blue.png'}
                            alt={mate.color}
                            className="crewmate-avatar"
                        />
                        <p className="crewmate-name">{mate.name}</p>
                        <p className="crewmate-role">{mate.role}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SummaryPage
