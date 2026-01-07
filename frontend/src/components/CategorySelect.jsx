import { useState } from 'react';
import { styles } from '../styles';
import { ChevronDown } from 'lucide-react';

const CategorySelect = ({ onCategoryChange }) => {
    const [category, setCategory] = useState('Movies');

    const handleChange = (e) => {
        const newCategory = e.target.value;
        setCategory(newCategory);
        if (onCategoryChange) {
            onCategoryChange(newCategory);
        }
    };

    return (
        <div style={styles.section}>
            <label style={styles.label}>Select category:</label>
            <div style={styles.selectWrapper}>
                <select
                    value={category}
                    onChange={handleChange}
                    style={styles.select}
                >
                    <option value="Movies">Movies</option>
                    <option value="Series">Series</option>
                </select>
                <ChevronDown style={styles.selectIcon} />
            </div>
        </div>
    );
};

export default CategorySelect;