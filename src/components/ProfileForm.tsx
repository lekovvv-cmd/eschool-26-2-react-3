import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { UserRound, BriefcaseBusiness, Send, LoaderCircle } from 'lucide-react'
import { GENDERS, INDUSTRIES, profileSchema } from '../schema'
import type { ProfileInput, ProfileData } from '../schema'
import { submitProfile } from '../server'
import type { Scenario } from '../server'
import type { Scene } from './App'
import TextField from './TextField'
import RadioGroup from './RadioGroup'
import CheckboxField from './CheckboxField'

const EMPTY_VALUES: ProfileInput = {
  lastName: '',
  firstName: '',
  middleName: '',
  noMiddleName: false,
  gender: '',
  birthDate: '',
  workplace: '',
  consent: false,
}
const options = GENDERS.map((value) => ({
  value,
  label: value === 'male' ? 'Мужской' : 'Женский',
}))
type Props = { scenario: Scenario; onResponse: (scene: Scene) => void }

export default function ProfileForm({ scenario, onResponse }: Props) {
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInput, unknown, ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: EMPTY_VALUES,
    shouldUnregister: true,
  })
  const noMiddleName = useWatch({ control, name: 'noMiddleName' })
  const workplace = useWatch({ control, name: 'workplace' })

  function clearScene() {
    onResponse({ name: 'idle' })
  }

  async function onSubmit(data: ProfileData) {
    clearScene()
    const response = await submitProfile(data, scenario)
    if (response.status === 200) {
      onResponse({ name: 'success', data })
    } else if (response.status === 500) {
      onResponse({
        name: 'error',
        message: 'Сервер временно недоступен. Попробуйте позже.',
      })
    } else if (response.body.status === 'error') {
      onResponse({ name: 'error', message: response.body.message })
    } else {
      response.body.fields.forEach(({ field, message }, index) =>
        setError(
          field,
          { type: 'server', message },
          { shouldFocus: index === 0 },
        ),
      )
    }
  }
  return (
    <form
      className="panel"
      noValidate
      onSubmit={handleSubmit(onSubmit, clearScene)}
    >
      <section>
        <h2>
          <UserRound />
          Личные данные
        </h2>
        <div className="grid">
          <TextField
            id="lastName"
            label="Фамилия"
            placeholder="Иванов"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
          <TextField
            id="firstName"
            label="Имя"
            placeholder="Иван"
            autoComplete="given-name"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <div className="wide">
            <TextField
              id="middleName"
              label="Отчество"
              placeholder="Иванович"
              autoComplete="additional-name"
              error={errors.middleName?.message}
              {...register('middleName', { disabled: noMiddleName })}
            />
            <CheckboxField
              id="noMiddleName"
              label="Нет отчества"
              {...register('noMiddleName', { deps: ['middleName'] })}
            />
          </div>
          <RadioGroup
            legend="Пол"
            options={options}
            error={errors.gender?.message}
            {...register('gender')}
          />
          <TextField
            id="birthDate"
            type="date"
            label="Дата рождения"
            error={errors.birthDate?.message}
            {...register('birthDate')}
          />
        </div>
      </section>
      <section>
        <h2>
          <BriefcaseBusiness />
          Работа и доход
        </h2>
        <div className="grid">
          <div className="wide">
            <TextField
              id="workplace"
              label="Место работы"
              autoComplete="organization"
              placeholder="Название компании (необязательно)"
              error={errors.workplace?.message}
              {...register('workplace')}
            />
          </div>
          {workplace.trim() !== '' && (
            <>
              <div className="wide">
                <TextField
                  id="industry"
                  label="Сфера деятельности компании"
                  placeholder="Начните вводить или выберите из списка"
                  list="industry-list"
                  error={errors.industry?.message}
                  {...register('industry')}
                />
                <datalist id="industry-list">
                  {INDUSTRIES.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
              </div>
              <TextField
                id="officialIncome"
                inputMode="numeric"
                label="Официальный доход, ₽"
                error={errors.officialIncome?.message}
                {...register('officialIncome', { deps: ['totalIncome'] })}
              />
              <TextField
                id="totalIncome"
                inputMode="numeric"
                label="Общий доход, ₽"
                error={errors.totalIncome?.message}
                {...register('totalIncome')}
              />
            </>
          )}
        </div>
      </section>
      <footer>
        <CheckboxField
          id="consent"
          label="Согласие на обработку данных"
          error={errors.consent?.message}
          {...register('consent')}
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <LoaderCircle />
              Отправляю...
            </>
          ) : (
            <>
              <Send />
              Отправить
            </>
          )}
        </button>
      </footer>
    </form>
  )
}
