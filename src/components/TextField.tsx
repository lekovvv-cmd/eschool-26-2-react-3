import type { ComponentProps } from 'react'
type Props = ComponentProps<'input'> & {
  id: string
  label: string
  error?: string
}
export default function TextField({ id, label, error, ...input }: Props) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        {...input}
        id={id}
        className={error ? 'invalid' : ''}
        aria-invalid={!!error}
        aria-describedby={error ? id + '-error' : undefined}
      />
      {error && (
        <span role="alert" id={id + '-error'}>
          {error}
        </span>
      )}
    </div>
  )
}
