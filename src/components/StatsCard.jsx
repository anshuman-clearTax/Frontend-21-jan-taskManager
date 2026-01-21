import './StatsCard.css';

function StatsCard({ label, value, variant = 'default', icon }) {
    return (
        <div className={`stats-card stats-card--${variant}`}>
            <div className="stats-card__icon">{icon}</div>
            <div className="stats-card__content">
                <span className="stats-card__value">{value}</span>
                <span className="stats-card__label">{label}</span>
            </div>
        </div>
    );
}

export default StatsCard;
