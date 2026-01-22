import { useState, useCallback, useContext, createContext } from 'react';
import type { ReactNode } from 'react';

interface ActionLogContextType {
  actionLog: string[];
  logAction: (action: string) => void;
}

const ActionLogContext = createContext<ActionLogContextType | undefined>(undefined);

export function ActionLogProvider({ children }: { children: ReactNode }) {
  const [actionLog, setActionLog] = useState<string[]>([]);

  const logAction = useCallback((action: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ${action}`;
    setActionLog((prev) => [logMessage, ...prev]);
    console.log(logMessage);
  }, []);

  return (
    <ActionLogContext.Provider value={{ actionLog, logAction }}>
      {children}
    </ActionLogContext.Provider>
  );
}

export function useActionLog() {
  const context = useContext(ActionLogContext);
  if (context === undefined) {
    throw new Error('useActionLog must be used within ActionLogProvider');
  }
  return context;
}
