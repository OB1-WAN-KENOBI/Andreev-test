import { useActionLog } from '../../hooks/useActionLog';
import styles from './ActionLog.module.css';

export function ActionLog() {
  const { actionLog } = useActionLog();

  return (
    <div className={styles.actionLog}>
      <h3>Лог действий:</h3>
      {actionLog.length === 0 ? (
        <p className={styles.logEmpty}>Действия будут отображаться здесь</p>
      ) : (
        <ul className={styles.logList}>
          {actionLog.slice(0, 50).map((log) => (
            <li key={log}>{log}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
