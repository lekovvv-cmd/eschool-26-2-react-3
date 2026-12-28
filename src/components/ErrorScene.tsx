import { CircleAlert } from 'lucide-react'
export default function ErrorScene({ message }: { message: string }) {
  return (
    <section className="result failure" role="alert">
      <h2>
        <CircleAlert />
        Не удалось отправить анкету
      </h2>
      {message}
    </section>
  )
}
