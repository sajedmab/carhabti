import { t } from '../i18n';
import React, { useState } from 'react';
import './Tools.css';

// Nodes are listed in flow order: [name, role]
const SYSTEMS = {
    Cooling: { loop: true, nodes: [['Water pump', 'Circulates the coolant.'], ['Engine block', 'Passes its heat to the coolant.'], ['Thermostat', 'Opens the radiator path once the engine is warm.'], ['Radiator', 'Cools the liquid, helped by the fan.']] },
    Braking: { nodes: [['Pedal', 'Takes the driver\'s force.'], ['Booster', 'Multiplies that force.'], ['Master cylinder', 'Turns force into hydraulic pressure.'], ['ABS unit', 'Modulates pressure to prevent wheel lock.'], ['Calipers', 'Press the pads on the discs.']] },
    Charging: { nodes: [['Alternator', 'Generates power while the engine runs.'], ['Battery', 'Stores energy for starting.'], ['Fuse box', 'Protects and distributes circuits.'], ['Equipment', 'Lights, wipers, radio and sensors.']] },
};

export default function Diagrams() {
    const [system, setSystem] = useState('Cooling');
    const [sel, setSel] = useState(0);
    const { nodes, loop } = SYSTEMS[system];
    const height = nodes.length * 90;

    return (
        <section className="tool">
            <h1>{t('Diagrammes techniques')}</h1>
            <p>Simplified schematics. Select a part to see what it does.</p>
            <div className="tool-tabs">
                {Object.keys(SYSTEMS).map(k => (
                    <button key={k} aria-pressed={k === system} onClick={() => { setSystem(k); setSel(0); }}>{k}</button>
                ))}
            </div>
            <div className="tool-grid">
                <svg viewBox={`0 0 320 ${height}`} className="tool-svg">
                    <defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8z" /></marker></defs>
                    {loop && <path className="wire" markerEnd="url(#arr)" d={`M60 ${height - 62}H20V38H58`} />}
                    {nodes.map(([name], i) => (
                        <g key={name} role="button" tabIndex="0" className={i === sel ? 'on' : ''}
                            onClick={() => setSel(i)} onKeyDown={e => e.key === 'Enter' && setSel(i)}>
                            {i > 0 && <path className="wire" markerEnd="url(#arr)" d={`M160 ${i * 90 - 28}V${i * 90 + 10}`} />}
                            <rect x="60" y={i * 90 + 12} width="200" height="50" rx="6" />
                            <text x="160" y={i * 90 + 42}>{name}</text>
                        </g>
                    ))}
                </svg>
                <article className="tool-card" aria-live="polite">
                    <h3>{nodes[sel][0]}</h3>
                    <p>{nodes[sel][1]}</p>
                </article>
            </div>
        </section>
    );
}
