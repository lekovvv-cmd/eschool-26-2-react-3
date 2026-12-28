import { useEffect, useRef, useState } from 'react'
import { PanelsTopLeft } from 'lucide-react'
import type { Scenario } from '../server'
import type { ProfileData } from '../schema'
import ProfileForm from './ProfileForm'
import ScenarioPicker from './ScenarioPicker'
import SuccessScene from './SuccessScene'
import ErrorScene from './ErrorScene'

export type Scene =
  | { name: 'idle' }
  | { name: 'success'; data: ProfileData }
  | { name: 'error'; message: string }
export default function App() {
  const [scenario, setScenario] = useState<Scenario>('ok')
  const [scene, setScene] = useState<Scene>({ name: 'idle' })
  const content = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (
      scene.name !== 'idle' &&
      content.current &&
      content.current.getBoundingClientRect().top < 0
    ) {
      content.current.scrollIntoView()
    }
  }, [scene])

  return (
    <>
      <header>
        <div>
          <PanelsTopLeft />
          Практикум <span>/</span> React + TypeScript
        </div>
      </header>
      <main>
        <h1>Анкета пользователя</h1>
        <div className="layout">
          <ScenarioPicker value={scenario} onChange={setScenario} />
          <div className="content" ref={content}>
            {scene.name === 'success' && <SuccessScene data={scene.data} />}
            {scene.name === 'error' && <ErrorScene message={scene.message} />}
            <ProfileForm scenario={scenario} onResponse={setScene} />
          </div>
        </div>
      </main>
    </>
  )
}
