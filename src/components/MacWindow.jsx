import './MacWindow.css';

function MacWindow({ title, children, onClose }) {
    return (
        <div className="mac-window fade-in">
            <div className="mac-window__titlebar">
                <div className="mac-window__buttons">
                    <button
                        className="mac-window__btn mac-window__btn--close"
                        onClick={onClose}
                        aria-label="Close window"
                    />
                    <span className="mac-window__btn mac-window__btn--minimize"></span>
                    <span className="mac-window__btn mac-window__btn--maximize"></span>
                </div>
                <span className="mac-window__title">{title}</span>
                <div className="mac-window__spacer"></div>
            </div>
            <div className="mac-window__content">
                {children}
            </div>
        </div>
    );
}

export default MacWindow;
