import { t } from '../../i18n';
import { findPhoto } from '../../components/CarImage';
import { CARS } from '../../data/carCatalog';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../auth/Auth.css'; // Reuse auth form styles for simplicity but inside container

const AddCar = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        color: '',
        year: '',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        pricePerDay: '',
        description: '',
        imageUrl: '',
        seats: '',
        category: 'Economy'
    });

    const pickModel = async (e) => {
        const car = CARS[e.target.value];
        const photo = await findPhoto(car.brand, car.model);
        setFormData(f => ({ ...f, ...car, imageUrl: photo?.src || '' }));
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/car', formData);
            navigate('/admin/dashboard');
        } catch (err) {
            console.error(err);
            alert('Error adding car');
        }
    };

    return (
        <div className="container fade-in" style={{ padding: '2rem 0', maxWidth: '600px' }}>
            <div className="card">
                <h2 className="text-center" style={{ marginBottom: '2rem' }}>Post New Car</h2>
                <form onSubmit={handleSubmit}>
                    <select className="form-input" defaultValue="" onChange={pickModel} aria-label="Known model">
                        <option value="" disabled>Fill from a known model…</option>
                        {CARS.map((c, i) => <option key={c.model} value={i}>{c.brand} {c.model} ({c.year})</option>)}
                    </select>
                    <div className="form-group">
                        <label className="form-label">{t('Brand')}</label>
                        <input name="brand" value={formData.brand} onChange={handleChange} className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Model')}</label>
                        <input name="model" value={formData.model} onChange={handleChange} className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Color')}</label>
                        <input name="color" value={formData.color} onChange={handleChange} className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Year')}</label>
                        <input type="number" name="year" value={formData.year} onChange={handleChange} className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Transmission')}</label>
                        <select name="transmission" value={formData.transmission} onChange={handleChange} className="form-input">
                            <option value="Automatic">{t('Automatic')}</option>
                            <option value="Manual">{t('Manual')}</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Fuel Type')}</label>
                        <select name="fuelType" value={formData.fuelType} onChange={handleChange} className="form-input">
                            <option value="Petrol">{t('Petrol')}</option>
                            <option value="Diesel">{t('Diesel')}</option>
                            <option value="Electric">{t('Electric')}</option>
                            <option value="Hybrid">{t('Hybrid')}</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Seats')}</label>
                        <input type="number" name="seats" value={formData.seats} onChange={handleChange} className="form-input" required min="1" max="10" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Category')}</label>
                        <select name="category" value={formData.category} onChange={handleChange} className="form-input">
                            <option value="Economy">{t('Economy')}</option>
                            <option value="Premium">{t('Premium')}</option>
                            <option value="Luxury">{t('Luxury')}</option>
                            <option value="Electric">{t('Electric')}</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Price per day (TND)')}</label>
                        <input type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">{t('Description')}</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} className="form-input" rows="3"></textarea>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Image URL</label>
                        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="form-input" required />
                    </div>
                    <button type="submit" className="btn btn-primary w-full">{t('Post Car')}</button>
                </form>
            </div>
        </div>
    );
};

export default AddCar;
