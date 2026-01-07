import { styles } from '../styles';
import { Save } from 'lucide-react';

const SaveButton = ({ titles = [], onSave }) => {
    const isDisabled = titles.length < 3;

    const handleSave = () => {
        if (!isDisabled && onSave) {
            onSave(titles);
        }
    };

    return (
        <div style={styles.section}>
            <button
                onClick={handleSave}
                disabled={isDisabled}
                style={{
                    ...styles.saveButton,
                    ...(isDisabled ? styles.saveButtonDisabled : {})
                }}
            >
                <Save style={{ width: '20px', height: '20px' }} />
                SAVE WATCHLIST
            </button>
            {isDisabled && (
                <p style={styles.saveNote}>
                    Add at least 3 titles to save your watchlist.
                </p>
            )}
        </div>
    );
};

export default SaveButton;