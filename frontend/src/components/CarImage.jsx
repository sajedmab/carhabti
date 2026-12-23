import React, { useEffect, useState } from 'react';
import './CarImage.css';

const cache = new Map();

// Lead photo of the model's Wikipedia article
export function findPhoto(brand, model) {
    const title = encodeURIComponent(`${brand} ${model}`.trim().replace(/\s+/g, '_'));
    if (!cache.has(title)) {
        cache.set(title, fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`)
            .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
            .then(d => (d.thumbnail ? { src: d.thumbnail.source, page: d.content_urls.desktop.page } : null))
            .catch(() => { cache.delete(title); return null; }));
    }
    return cache.get(title);
}

export default function CarImage({ car }) {
    // Files under /cars/ are identical placeholders, so they are ignored
    const own = car.imageUrl && !car.imageUrl.includes('/cars/') ? car.imageUrl : null;
    const key = `${car.brand} ${car.model}`;
    const [found, setFound] = useState(null);

    useEffect(() => {
        let live = true;
        if (!own) findPhoto(car.brand, car.model).then(p => live && setFound({ key, ...p }));
        return () => { live = false; };
    }, [own, key, car.brand, car.model]);

    const photo = own ? { src: own } : found?.key === key ? found : null;
    return (
        <div className="car-photo">
            {photo?.src ? <img src={photo.src} alt={key} loading="lazy" /> : <span>{key}</span>}
            {photo?.page && <a href={photo.page} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>Photo: Wikipedia</a>}
        </div>
    );
}
