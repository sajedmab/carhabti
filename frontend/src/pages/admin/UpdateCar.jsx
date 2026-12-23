import { t } from '../../i18n';
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

const UpdateCar = () => {
    const { id } = useParams();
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

    useEffect(() => {
        let isMounted = true;
        api.get(`/admin/car/${id}`)
            .then(res => {
                if (isMounted) setFormData(res.data);
            })
            .catch(err => {
                console.error(err);
            });
        return () => { isMounted = false; };
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/admin/car/${id}`, formData);
            navigate('/admin/dashboard');
        } catch (err) {
            console.error(err);
            alert('Error updating car');
        }
    };

    return (
        <div className="container fade-in" style={{ padding: '2rem 0', maxWidth: '600px' }}>
            <div className="card">
                <h2 className="text-center" style={{ marginBottom: '2rem' }}>{t('Update Car')}</h2>
                <form onSubmit={handleSubmit}>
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
                    <button type="submit" className="btn btn-primary w-full">{t('Update Car')}</button>
                </form>
            </div>
        </div>
    );
};

export default UpdateCar;
