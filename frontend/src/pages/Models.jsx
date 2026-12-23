import { t } from '../i18n';
import React from 'react';
import CarImage from '../components/CarImage';
import { CARS } from '../data/carCatalog';
import './Tools.css';

export default function Models() {
    return (
        <section className="tool">
            <h1>{t('Car models')}</h1>
            <p>Example models and daily prices. Availability and booking are under Browse cars.</p>
            <div className="model-grid">
                {CARS.map(car => (
                    <article key={car.brand + car.model} className="tool-card">
                        <div className="model-photo"><CarImage car={car} /></div>
                        <h3>{car.brand} {car.model}</h3>
                        <p>Make: {car.brand}<br />Model: {car.model}<br />Year: {car.year}</p>
                        <strong>{car.pricePerDay} TND / day</strong>
                    </article>
                ))}
            </div>
        </section>
    );
}
