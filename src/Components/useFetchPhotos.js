import { useEffect, useState } from "react";

function useFetchPhotos() {

    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const getPhotos = async () => {
            try {
                const res = await fetch("https://picsum.photos/v2/list?limit=30");

                if (!res.ok) {
                    throw new Error("API error");
                }

                const data = await res.json();
                setPhotos(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getPhotos();

    }, []);

    return { photos, loading, error };
}

export default useFetchPhotos;