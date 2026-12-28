import type { ComponentProps } from 'react'
type Props = ComponentProps<'input'> & {
  legend: string
  options: { label: string; value: string }[]
  error?: string
}
export default function RadioGroup({
  legend,
  options,
  error,
  ...input
}: Props) {
  const errorId = input.name + '-error'
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="radios">
        {options.map(({ label, value }) => (
          <label key={value} htmlFor={value}>
            <input
              {...input}
              type="radio"
              id={value}
              value={value}
              className={error ? 'invalid' : ''}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
            />
            {label}
          </label>
        ))}
      </div>
      {error && (
        <span role="alert" id={errorId}>
          {error}
        </span>
      )}
    </fieldset>
  )
}
