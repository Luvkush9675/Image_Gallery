import { useReducer, useState, useMemo, useCallback } from "react";
import useFetchPhotos from "./useFetchPhotos";
import { favReducer } from "./favouritesReducer";

function Gallery() {

    const { photos, loading, error } = useFetchPhotos();

    const [search, setSearch] = useState("");

    const [favs, dispatch] = useReducer(
        favReducer,
        JSON.parse(localStorage.getItem("favourites")) || []
    );

    const handleSearch = useCallback((e) => {
        setSearch(e.target.value);
    }, []);

    const filteredPhotos = useMemo(() => {

        return photos.filter((p) =>
            p.author.toLowerCase().includes(search.toLowerCase())
        );

    }, [photos, search]);

    if (loading) {
        return <p className="text-center mt-10">Loading photos...</p>;
    }

    if (error) {
        return <p className="text-center text-red-500">{error}</p>;
    }

    return (
        <div className="p-5 bg-pink-500 min-h-screen">
            <h1 className="text-center text-5xl">Photo Gallery</h1>

            <input
                type="text"
                placeholder="Search by author..."
                onChange={handleSearch}
                className="border p-2 mb-4 w-full"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">

                {filteredPhotos.map((photo) => {

                    const isFav = favs.find((f) => f.id === photo.id);

                    return (
                        <div key={photo.id} className="border rounded p-2">

                            <img
                                src={photo.download_url}
                                className="w-full h-48 object-cover"
                            />

                            <div className="flex justify-between mt-2">

                                <p className="text-sm">{photo.author}</p>

                                <button
                                    onClick={() =>
                                        dispatch({ type: "toggle", payload: photo })
                                    }
                                >
                                    {isFav ? "❤️" : "🤍"}
                                </button>

                            </div>

                        </div>
                    );
                })}
            </div>

        </div>
    );
}

export default Gallery;