import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type Settings = {
  dayStartMinutes: number;
  dayEndMinutes: number;
};

type SettingsContextValue = Settings & {
  updateSettings: (patch: Partial<Settings>) => void;
};

export const defaultSettings: Settings = {
  dayStartMinutes: 8 * 60,
  dayEndMinutes: 23 * 60,
};

const MINUTES_IN_DAY = 24 * 60;

function isValid({ dayStartMinutes: start, dayEndMinutes: end }: Settings) {
  return (
    Number.isInteger(start) &&
    Number.isInteger(end) &&
    start >= 0 &&
    end <= MINUTES_IN_DAY &&
    start < end
  );
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      return isValid(next) ? next : prev;
    });
  }, []);

  const contextValue = useMemo(
    () => ({ ...settings, updateSettings }),
    [settings, updateSettings],
  );

  return <SettingsContext value={contextValue}>{children}</SettingsContext>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return ctx;
}
