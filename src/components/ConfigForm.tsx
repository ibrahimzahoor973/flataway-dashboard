import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const ConfigForm = () => {
    const router = useRouter();
    const { cellId } = router.query;
    const [color, setColor] = useState('');
    const [hyperlink, setHyperlink] = useState('');

    useEffect(() => {
        if (cellId) {
            const config = JSON.parse(localStorage.getItem(`buttonConfig-${cellId}`) || '{}');
            if (config) {
                setColor(config.color || '');
                setHyperlink(config.hyperlink || '');
            }
        }
    }, [cellId]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newConfig = { color, hyperlink };
        localStorage.setItem(`buttonConfig-${cellId}`, JSON.stringify(newConfig));
        router.push('/');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="color">Button Color:</label>
                <input
                    type="text"
                    id="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="hyperlink">Button Hyperlink:</label>
                <input
                    type="url"
                    id="hyperlink"
                    value={hyperlink}
                    onChange={(e) => setHyperlink(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Save Configuration</button>
        </form>
    );
};

export default ConfigForm;