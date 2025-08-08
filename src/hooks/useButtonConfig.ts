import { useState, useEffect } from 'react';

type ButtonConfig = {
    title?: string;
    color: string;
    hyperlink: string;
};

const LOCAL_STORAGE_KEY = 'buttonConfigs';

export const useButtonConfig = () => {
    const [buttonConfigs, setButtonConfigs] = useState<ButtonConfig[]>(
        Array(9).fill({ color: '', hyperlink: '' })
    );

    useEffect(() => {
        const storedConfigs = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedConfigs) {
            setButtonConfigs(JSON.parse(storedConfigs));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(buttonConfigs));
    }, [buttonConfigs]);

    const setButtonConfig = (index: number, config: ButtonConfig) => {
        const updatedConfigs = [...buttonConfigs];
        updatedConfigs[index] = config;
        setButtonConfigs(updatedConfigs);
    };

    const editButtonConfig = (index: number, config: ButtonConfig) => {
        setButtonConfig(index, config);
    };

    const deleteButtonConfig = (index: number) => {
        const updatedConfigs = [...buttonConfigs];
        updatedConfigs[index] = { color: '', hyperlink: '' };
        setButtonConfigs(updatedConfigs);
    };

    return {
        buttonConfigs,
        setButtonConfig,
        editButtonConfig,
        deleteButtonConfig,
    };
};