import { useState, useEffect } from 'react';
import { styles } from '../styles';
import { Plus } from 'lucide-react';

const AddTitle = ({ onAddTitle }) => {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState(false);
    const [isValid, setIsValid] = useState(false);

    // regex koji dopusta samo 3 karaktera i vise i dopusta interpukcijske znakove 
    const titleRegex = /^[a-zA-Z0-9\s:'-]{3,}$/;

    // stavljamo debounce za 300 ms tj kada prestane kucati
    useEffect(() => {
        const handler = setTimeout(() => {
            if (inputValue.trim() === '') {
                setIsValid(false);
                setError(false);
            } else if (!titleRegex.test(inputValue.trim())) {
                setIsValid(false);
                setError(true);
            } else {
                setIsValid(true);
                setError(false);
            }
        }, 300);

        return () => clearTimeout(handler);
    }, [inputValue]);

    const handleAdd = () => {
        if (isValid) {
            if (onAddTitle) onAddTitle(inputValue.trim());
            setInputValue('');
            setIsValid(false);
        } else {
            setError(true);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleAdd();
    };

    return (
        <div style={styles.section}>
            <label style={styles.label}>Add title</label>
            <div style={{ position: 'relative', width: '100%' }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter a movie or series title..."
                    style={{
                        ...styles.input,
                        paddingRight: '216px' // ne vjerujem da je responzivno zbog manualnog paddinga 
                    }}
                    onKeyPress={handleKeyPress}
                />
                <button
                    onClick={handleAdd}
                    disabled={!isValid}
                    style={{
                        position: 'absolute',
                        right: '5px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        border: 'none',
                        background: 'transparent',
                        cursor: isValid ? 'pointer' : 'not-allowed',
                        padding: '5px'
                    }}
                >
                    <Plus style={{ width: '20px', height: '20px', color: isValid ? '#000' : '#aaa' }} />
                </button>
            </div>
            {error && (
                <p style={styles.errorText}>
                    Please enter a valid title (min 3 characters)
                </p>
            )}
        </div>
    );
};

export default AddTitle;
