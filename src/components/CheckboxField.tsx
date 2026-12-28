import type { ComponentProps } from 'react'
type Props = ComponentProps<'input'> & {
  id: string
  label: string
  error?: string
}
export default function CheckboxField({ id, label, error, ...input }: Props) {
  return (
    <div className="check">
      <label htmlFor={id}>
        <input
          {...input}
          id={id}
          type="checkbox"
          className={error ? 'invalid' : ''}
          aria-invalid={!!error}
          aria-describedby={error ? id + '-error' : undefined}
        />
        {label}
      </label>
      {error && (
        <span role="alert" id={id + '-error'}>
          {error}
        </span>
      )}
    </div>
  )
}
