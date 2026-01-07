import { useEffect, useState } from "react";
import { getWatchlist } from "../api/WatchlistApi";
import { styles } from "../styles";

const WatchlistTable = () => {
    const [titles, setTitles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTitles = async () => {
            try {
                const response = await getWatchlist();
                console.log("ovo je responseee", response);
                const data = Array.isArray(response) ? response : response.data.data ?? [];
                setTitles(data);
            } catch (error) {
                console.error("Error fetching titles:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTitles();
    }, []);

    if (loading) return <p style={{ textAlign: "center", marginTop: "16px" }}>Loading...</p>;
    if (!titles.length) return <p style={{ textAlign: "center", marginTop: "16px" }}>No titles found.</p>;

    return (
        <table style={{ ...styles.table, width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
            <thead>
                <tr>
                    <th style={{ textAlign: "left", padding: "12px" }}>Title</th>
                    <th style={{ textAlign: "right", padding: "12px" }}>Count</th>
                </tr>
            </thead>
            <tbody>
                {titles.map((item) => (
                    <tr key={item.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                        <td style={{ padding: "12px", color: "#334155" }}>{item.title}</td>
                        <td style={{ padding: "12px", textAlign: "right", color: "#334155" }}>{item.count}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default WatchlistTable;
