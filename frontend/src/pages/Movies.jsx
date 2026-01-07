import { useState, useEffect } from 'react';
import { styles } from '../styles';

import Header from '../components/Header';
import CategorySelect from '../components/CategorySelect';
import AddTitle from '../components/AddTitle';
import AvailableTitles from '../components/AvailableTitles';
import SaveButton from '../components/SaveButton';
import SubHeader from '../components/SubHeader';
import TitlesTable from '../components/TitlesTable';

import { saveWatchlistApi } from '../api/WatchlistApi';
import { addTitles } from '../api/TitleApi';
import WatchlistTable from '../components/WatchlistTable';

const Movies = () => {

    const [titles, setTitles] = useState([]);
    const [watchlists, setWatchlists] = useState([]);

    const handleAddTitle = (newTitle) => {
        setTitles([...titles, newTitle]);
        console.log(titles);
    };

    const handleTitlesChange = (newTitles) => {
        setTitles(newTitles);
    };

    const handleSaveWatchlist = async (titlesToSave) => {
        if (titlesToSave.length === 0) return;

        try {
            const res = await saveWatchlistApi(titlesToSave);
            const res1 = await addTitles(titlesToSave);
            console.log('Saved watchlist:', res.data);
            setWatchlists([...watchlists, [...titlesToSave]]);
            setTitles([]);
            alert('Watchlist saved successfully!');
        } catch (error) {
            console.log(error);
            alert(error.message);
        }
    };

    useEffect(() => {
        console.log('Updated titles:', titles);
    }, [titles]);

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <div style={styles.card}>

                    <Header />

                    <CategorySelect />

                    <AddTitle onAddTitle={handleAddTitle} />

                    <AvailableTitles
                        titles={titles}
                        onTitlesChange={handleTitlesChange}
                    />

                    <SaveButton
                        titles={titles}
                        onSave={handleSaveWatchlist}
                    />

                </div>
                <div style={styles.content}>
                    <div style={styles.card}>
                        <SubHeader />
                        <TitlesTable />
                        {/* <SubHeader />
                        <WatchlistTable /> */}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Movies