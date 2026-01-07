import { X } from 'lucide-react';
import { styles } from '../styles';

const AvailableTitles = ({ titles = [], onTitlesChange }) => {
    const handleRemove = (index) => {
        const newTitles = titles.filter((_, i) => i !== index);
        if (onTitlesChange) onTitlesChange(newTitles);
    };

    return (
        <div style={styles.section}>
            <label style={styles.label}>Your Available Titles</label>
            <div style={styles.titlesContainer}>
                {titles.map((title, index) => (
                    <span key={index} style={styles.titleTag}>
                        {title}
                        <button
                            onClick={() => handleRemove(index)}
                            style={styles.removeButton}
                        >
                            <X style={{ width: '16px', height: '16px' }} />
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default AvailableTitles;
