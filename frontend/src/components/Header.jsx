import { styles } from '../styles';

const Header = () => (
    <div style={styles.header}>
        <div style={styles.headerTitle}>
            <img src='public/images/header.png' style={styles.icon}></img>
            <h1 style={styles.h1}>Watchlist Creator</h1>
        </div>
        <p style={styles.subtitle}>Build and save your personal movie & series watchlist.</p>
    </div>
);

export default Header;