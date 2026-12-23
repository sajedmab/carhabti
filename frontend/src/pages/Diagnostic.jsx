import { t } from '../i18n';
import React, { useState } from 'react';
import './Tools.css';

// [symptom, urgency (2 = stop, 1 = soon, 0 = monitor), likely causes, action]
const CHECKS = [
    ['Temperature gauge in the red', 2, 'Low coolant, leak, faulty fan or thermostat', 'Stop and switch off. Never open a hot radiator cap.'],
    ['Oil pressure light is on', 2, 'Low oil level or oil pump fault', 'Stop the engine now and check the oil level.'],
    ['Soft or sinking brake pedal', 2, 'Brake fluid leak or air in the circuit', 'Do not drive. Call for towing.'],
    ['Battery light while driving', 1, 'Alternator or drive belt fault', 'Limit electrical use and go to a garage.'],
    ['Engine will not crank', 1, 'Flat battery, bad terminal or starter', 'Check terminals, then test the battery.'],
    ['Squeal when braking', 1, 'Worn brake pads', 'Have the pads inspected this week.'],
    ['Check engine light, steady', 1, 'Sensor, ignition or emissions fault', 'Get the fault codes read with an OBD-II scanner.'],
    ['Weak air conditioning', 0, 'Dirty cabin filter or low refrigerant', 'Replace the filter and check again.'],
];
const LEVEL = ['Monitor', 'Visit a garage soon', 'Stop driving'];

export default function Diagnostic() {
    const [picked, setPicked] = useState([]);
    const toggle = (i) => setPicked(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i]);
    const results = picked.map(i => CHECKS[i]).sort((a, b) => b[1] - a[1]);

    return (
        <section className="tool">
            <h1>{t('Diagnostic')}</h1>
            <p>Select what you notice. This is general guidance, not a mechanic's inspection.</p>
            <div className="tool-grid">
                <div>
                    {CHECKS.map(([name], i) => (
                        <label key={name} className="tool-check">
                            <input type="checkbox" checked={picked.includes(i)} onChange={() => toggle(i)} /> {t(name)}
                        </label>
                    ))}
                </div>
                <div aria-live="polite">
                    {results.length === 0 && <p>Tick a symptom to see likely causes and what to do.</p>}
                    {results.map(([name, level, cause, action]) => (
                        <article key={name} className={`tool-card level-${level}`}>
                            <small>{t(LEVEL[level])}</small>
                            <h3>{t(name)}</h3>
                            <p>{cause}</p>
                            <strong>{action}</strong>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
