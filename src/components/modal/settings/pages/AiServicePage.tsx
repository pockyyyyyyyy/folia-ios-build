import React, { useState } from 'react';
import AiProviderSettings, { AI_SETTINGS_OPTIONS } from './ai/AiProviderSettings';
import NativeAiSettingsSection from '../NativeAiSettingsSection';
import { settingsCardClassFor } from '../settingsCardClasses';
import { useSettingsKitTheme } from '../kit';
import {
    isNativeAiRuntime,
    loadNativeAiSettings,
    saveNativeAiSettings,
    type NativeAiSettings,
} from '../../../../services/ai/nativeAiSettings';

// src/components/modal/settings/pages/AiServicePage.tsx
// The AI 服务 page: the provider, key, model and request options every AI feature reads — song theme
// generation and any later AI feature go through services/aiText with these settings.
// They used to be the tail of 外观, which made them look like part of the theme; they are one global
// connection, so they get a page of their own.
// On the native shell (iOS) there is no main process to hold keys and no deployed /api route, so the
// page edits the on-device native AI settings instead (NativeAiSettingsSection, services/ai).

const NativeAiServicePage: React.FC = () => {
    const { isDaylight } = useSettingsKitTheme();
    const [settings, setSettings] = useState<NativeAiSettings>(() => loadNativeAiSettings());
    const handleChange = (next: NativeAiSettings) => {
        setSettings(next);
        saveNativeAiSettings(next);
    };
    return (
        <NativeAiSettingsSection
            isDaylight={isDaylight}
            settingsCardClass={settingsCardClassFor(isDaylight)}
            utilityGhostButtonClass="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-[11px] font-semibold transition-colors disabled:opacity-50"
            settings={settings}
            onChange={handleChange}
        />
    );
};

const AiServicePage: React.FC = () => (isNativeAiRuntime() ? <NativeAiServicePage /> : <AiProviderSettings />);

export const OPTIONS = AI_SETTINGS_OPTIONS;

export default AiServicePage;
