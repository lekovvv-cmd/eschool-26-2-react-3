import { Server, Clock3 } from 'lucide-react'
import type { Scenario } from '../server'
const scenarios: { id: Scenario; code: number; label: string }[] = [
  { id: 'ok', code: 200, label: 'Успешная отправка' },
  { id: 'retry', code: 400, label: 'Ошибки в полях' },
  { id: 'error', code: 400, label: 'Отказ в приёме' },
  { id: 'fail', code: 500, label: 'Сбой сервера' },
]
export default function ScenarioPicker({
  value,
  onChange,
}: {
  value: Scenario
  onChange: (scenario: Scenario) => void
}) {
  return (
    <aside className="panel">
      <fieldset>
        <legend>
          <Server />
          Ответ сервера
        </legend>
        {scenarios.map(({ id, code, label }) => (
          <label className="scenario" key={id}>
            <input
              type="radio"
              name="scenario"
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
            />
            <span className={'code status-' + code}>{code}</span>
            {label}
          </label>
        ))}
      </fieldset>
      <p>
        <Clock3 />
        Задержка ответа · 1 сек
      </p>
    </aside>
  )
}
