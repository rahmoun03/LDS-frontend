import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const ContactMap = () => {
    // Marrakech coordinates
    const position = [31.6295, -7.9811];

    return (
        <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl relative z-10">
            <MapContainer center={position} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <Marker position={position}>
                    <Popup>
                        Nove Experience <br /> Marrakech, Morocco.
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};

export default ContactMap;
