import { useTheme } from '../context/ThemeContext';
import './ThemeToggle.css';

function ThemeToggle() {
    const { isDark, toggleTheme } = useTheme();

    return (
        <button
            className={`theme-toggle ${isDark ? 'theme-toggle--dark' : ''}`}
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {/* Toggle Track */}
            <div className="theme-toggle__track">
                {/* Stars (visible in dark mode) */}
                <div className="theme-toggle__stars">
                    <span className="star star--1">✦</span>
                    <span className="star star--2">✧</span>
                    <span className="star star--3">✦</span>
                </div>

                {/* Clouds (visible in light mode) */}
                <div className="theme-toggle__clouds">
                    <span className="cloud cloud--1">☁</span>
                    <span className="cloud cloud--2">☁</span>
                </div>

                {/* Sliding Orb with Sun/Moon */}
                <div className="theme-toggle__orb">
                    {/* Sun Face */}
                    <div className="theme-toggle__sun">
                        <span className="sun-face">☀</span>
                        <div className="sun-rays">
                            <span></span><span></span><span></span><span></span>
                            <span></span><span></span><span></span><span></span>
                        </div>
                    </div>

                    {/* Moon Face */}
                    <div className="theme-toggle__moon">
                        <span className="moon-face">🌙</span>
                        <div className="moon-craters">
                            <span></span><span></span><span></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Canvas texture overlay */}
            <div className="theme-toggle__texture"></div>
        </button>
    );
}

export default ThemeToggle;
