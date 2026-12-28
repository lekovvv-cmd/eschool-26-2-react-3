import { CircleCheck } from 'lucide-react'
import type { ProfileData } from '../schema'
export default function SuccessScene({ data }: { data: ProfileData }) {
  return (
    <section className="result success" role="status">
      <h2>
        <CircleCheck />
        Анкета отправлена
      </h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  )
}
