import { styles } from '../styles';

const SubHeader = () => (
    <div style={styles.header}>
        <div style={styles.headerTitle}>
            <img src='public/images/statistics.png' style={styles.icon}></img>
            <h1 style={styles.h1}>Most Popular Titles</h1>
        </div>
    </div>
);

export default SubHeader;