import React, { useState, useEffect } from 'react';
import axios from '../api';
import requests from '../requests';

const ScreenDebug = () => {
    const [status, setStatus] = useState('Checking API...');
    const [error, setError] = useState(null);

    useEffect(() => {
        const checkAPI = async () => {
            try {
                const response = await axios.get(requests.fetchNetflixOriginals);
                setStatus(`API Connected! Status: ${response.status}`);
                console.log("API Success:", response.data);
            } catch (err) {
                console.error("API Failed:", err);
                setStatus('API Connection Failed');
                setError(err.message || 'Unknown Error');
            }
        };
        checkAPI();
    }, []);

    if (status === 'API Connected! Status: 200') return null; // Hide if successful

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: 'red',
            color: 'white',
            padding: '20px',
            zIndex: 9999,
            borderRadius: '10px',
            maxWidth: '300px'
        }}>
            <h3>Debug Info</h3>
            <p><strong>Status:</strong> {status}</p>
            {error && <p><strong>Error:</strong> {error}</p>}
            <p><strong>Suggestion:</strong> Check internet connection or API key.</p>
        </div>
    );
};

export default ScreenDebug;
