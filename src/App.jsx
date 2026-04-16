import axios from "axios";
import { useState, useEffect, useContext, createContext } from "react";

const cityContext = createContext(null);

function WeatherDisplay() {
    const cityName = useContext(cityContext);
    const [weatherObj, setWeatherObj] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (cityName) {
            axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=4ce5dacd78af938a1dbf38067ca325c4&units=metric`)
                .then(response => {
                    setWeatherObj(response.data);
                    setError("");
                })
                .catch(err => {
                    setError("City not found");
                    setWeatherObj(null);
                });
        }
    }, [cityName]);

    if (error) return <div className="mt-4 text-center fw-bold text-danger">{error}</div>;
    if (!weatherObj) return <div className="mt-4 text-center fw-bold" style={{ color: '#000' }}>Loading...</div>;

    return (
        <div className="text-center mt-4" style={{ color: '#000' }}>
            {/* Header Section */}
            <h1 className="fw-bold mb-1" style={{ fontSize: '2.5rem', letterSpacing: '-2px' }}>
                {Math.round(weatherObj.main.temp)}&deg;
            </h1>
            <h3 className="fw-semibold mb-1">{weatherObj.name}</h3>
            
            {/* Description Pill */}
            <div className="d-inline-block px-3 py-1 mb-4" style={{ 
                backgroundColor: 'rgba(0,0,0,0.1)', 
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: '600',
                textTransform: 'uppercase'
            }}>
                {weatherObj.weather[0].description}
            </div>
            
            {/* Redesigned Interior Box (The Stats Card) */}
            <div style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.3)', // Glass effect
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '20px',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)'
            }}>
                <div className="row g-0 align-items-center">
                    <div className="col-5">
                        <small className="d-block fw-bold opacity-50 text-uppercase" style={{ fontSize: '0.65rem' }}>Humidity</small>
                        <span className="fs-5 fw-bold">{weatherObj.main.humidity}%</span>
                    </div>
                    
                    {/* Vertical Divider */}
                    <div className="col-2 d-flex justify-content-center">
                        <div style={{ width: '1px', height: '30px', backgroundColor: 'rgba(0,0,0,0.1)' }}></div>
                    </div>

                    <div className="col-5">
                        <small className="d-block fw-bold opacity-50 text-uppercase" style={{ fontSize: '0.65rem' }}>Wind Speed</small>
                        <span className="fs-5 fw-bold">{weatherObj.wind.speed} <small style={{ fontSize: '0.7rem' }}>km/h</small></span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function App() {
    const [searchText, setSearchText] = useState('');
    const [contextValue, setContextValue] = useState('Lucknow');

    function handleSearchClick() {
        if (searchText.trim() !== "") {
            setContextValue(searchText);
        }
    }

    return (
        <div style={{ 
            display: 'grid', 
            placeItems: 'center', 
            width: '100vw', 
            height: '100vh', 
            background: 'radial-gradient(circle at center, #434343 0%, #000000 100%)', // True Graphite/Black Radial
            margin: 0,
            overflow: 'hidden',
            fontFamily: "'Inter', sans-serif"
        }}>
            <div className="card border-0 p-4" 
                 style={{ 
                    width: '360px', 
                    borderRadius: '30px', 
                    backgroundColor: '#FFBD88', // Soft Peach
                    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                    color: '#000'
                 }}>
                
                {/* Search Bar Redesign */}
                <div className="position-relative mb-2">
                    <input 
                        type="text" 
                        onChange={(e) => setSearchText(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
                        placeholder="Search City..." 
                        className="form-control border-0 shadow-none ps-4 py-3"
                        style={{ 
                            backgroundColor: 'rgba(255, 255, 255, 0.5)', 
                            borderRadius: '15px',
                            color: '#000',
                            fontWeight: '600',
                            paddingRight: '50px'
                        }}
                    />
                    <button 
                        onClick={handleSearchClick} 
                        className="btn position-absolute top-50 end-0 translate-middle-y me-2 p-0"
                        style={{ border: 'none', background: 'transparent' }}
                    >
                        <span style={{ fontSize: '1.2rem' }}>🔍</span>
                    </button>
                </div>

                <cityContext.Provider value={contextValue}>
                    <WeatherDisplay />
                </cityContext.Provider>
            </div>
        </div>
    );
}