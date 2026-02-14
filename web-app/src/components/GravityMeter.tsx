'use client';

import { useState, useEffect } from 'react';

export default function GravityMeter() {
    const [moisture, setMoisture] = useState(50);
    const [pumpOn, setPumpOn] = useState(false);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            const res = await fetch('/api/gravity');
            const data = await res.json();
            setMoisture(data.moistureLevel);
            setPumpOn(data.pumpStatus);
        } catch (error) {
            console.error('Failed to fetch gravity data:', error);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 2000); // Poll every 2 seconds
        return () => clearInterval(interval);
    }, []);

    const handleWater = async () => {
        setLoading(true);
        try {
            await fetch('/api/gravity', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pumpStatus: true }),
            });
            // Optimistic update
            setPumpOn(true);

            // Reset pump status after 5 seconds (simulation)
            setTimeout(async () => {
                await fetch('/api/gravity', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ pumpStatus: false }),
                });
                setPumpOn(false);
            }, 5000);

        } catch (error) {
            console.error('Failed to activate pump:', error);
        } finally {
            setLoading(false);
        }
    };

    // Calculate position: 0% moisture -> bottom, 100% moisture -> top
    // Invert for "top" CSS property: 100% moisture -> 0% top, 0% moisture -> ~90% top (to stay in container)
    const iconTopPosition = `${100 - moisture}%`;

    return (
        <div className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-xl shadow-lg border border-gray-200 w-full max-w-sm mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Gravity Meter</h2>

            <div className="relative w-24 h-64 bg-slate-200 rounded-full border-4 border-slate-300 overflow-hidden mb-6 shadow-inner">
                {/* Water Level Background */}
                <div
                    className="absolute bottom-0 left-0 w-full bg-blue-300 transition-all duration-1000 ease-in-out opacity-50"
                    style={{ height: `${moisture}%` }}
                />

                {/* Falling Icon */}
                <div
                    className="absolute left-1/2 transform -translate-x-1/2 transition-all duration-1000 ease-out text-4xl"
                    style={{ top: `calc(${iconTopPosition} - 2rem)` }} // Adjust so it stays within bounds
                >
                    {pumpOn ? '🚀' : '🍎'}
                </div>
            </div>

            <div className="mb-4 text-center">
                <p className="text-gray-600">Moisture: <span className="font-semibold">{moisture}%</span></p>
                <p className="text-sm text-gray-500">{pumpOn ? 'Restoring Gravity...' : 'Gravity Normal'}</p>
            </div>

            <button
                onClick={handleWater}
                disabled={loading || pumpOn}
                className={`px-6 py-2 rounded-full font-semibold text-white transition-colors ${pumpOn
                        ? 'bg-blue-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    }`}
            >
                {pumpOn ? 'Pumping...' : 'Water (Restore Gravity)'}
            </button>

            {/* Dev Tools for Simulation */}
            <div className="mt-8 pt-4 border-t border-gray-300 w-full">
                <p className="text-xs text-gray-400 mb-2 text-center uppercase tracking-wider">Dev Controls</p>
                <div className="flex gap-2 justify-center">
                    <button
                        onClick={async () => {
                            const newMoisture = Math.max(0, moisture - 10);
                            await fetch('/api/gravity', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ moistureLevel: newMoisture }),
                            });
                            setMoisture(newMoisture);
                        }}
                        className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded hover:bg-red-200"
                    >
                        Dry (-10%)
                    </button>
                    <button
                        onClick={async () => {
                            const newMoisture = Math.min(100, moisture + 10);
                            await fetch('/api/gravity', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ moistureLevel: newMoisture }),
                            });
                            setMoisture(newMoisture);
                        }}
                        className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded hover:bg-green-200"
                    >
                        Wet (+10%)
                    </button>
                </div>
            </div>
        </div>
    );
}
