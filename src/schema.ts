import { z } from 'zod'
export const GENDERS = ['male', 'female'] as const

export const INDUSTRIES = [
  'IT и разработка ПО',
  'Интернет и телеком',
  'Банки и финансы',
  'Страхование',
  'Розничная торговля',
  'Оптовая торговля',
  'Логистика и транспорт',
  'Производство',
  'Строительство и недвижимость',
  'Энергетика и ЖКХ',
  'Нефть и газ',
  'Сельское хозяйство',
  'Медицина и фармацевтика',
  'Образование',
  'Наука и исследования',
  'Медиа и развлечения',
  'Маркетинг и реклама',
  'Туризм и гостиницы',
  'Рестораны и кафе',
  'Госсектор и НКО',
  'Другое',
] as const

const name = z
  .string()
  .trim()
  .regex(
    /^[А-ЯЁ][А-Яа-яЁё -]*$/,
    'Начните с заглавной буквы. Используйте кириллицу, пробелы и дефисы.',
  )
const income = z
  .string()
  .trim()
  .min(1, 'Введите доход')
  .regex(/^\d+$/, 'Введите целое число')
  .pipe(z.coerce.number<string>().int('Введите целое число'))

function isAllowedAge(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const today = new Date()
  const birthday = new Date(today.getFullYear(), month - 1, day)
  const age = today.getFullYear() - year - (today < birthday ? 1 : 0)
  return age >= 18 && age <= 90
}

export const profileSchema = z
  .object({
    lastName: name,
    firstName: name,
    middleName: z.string().trim(),
    noMiddleName: z.boolean(),
    gender: z.string().pipe(z.enum(GENDERS, { error: 'Выберите пол' })),
    birthDate: z.iso
      .date({ error: 'Укажите дату рождения' })
      .refine(isAllowedAge, 'Возраст должен быть от 18 до 90 лет'),
    workplace: z.string().trim(),
    industry: z
      .string()
      .trim()
      .pipe(z.enum(INDUSTRIES, { error: 'Выберите сферу из списка' }))
      .optional(),
    officialIncome: income
      .refine((value) => value > 1000, 'Введите сумму больше 1 000 ₽')
      .optional(),
    totalIncome: income.optional(),
    consent: z
      .boolean()
      .refine((value) => value, 'Подтвердите согласие на обработку данных'),
  })
  .superRefine(
    (data, ctx) => {
      if (
        !data.noMiddleName &&
        !/^[А-Яа-яЁё][А-Яа-яЁё -]*$/.test(data.middleName)
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['middleName'],
          message: data.middleName
            ? 'Используйте кириллицу, пробелы и дефисы'
            : 'Укажите отчество или отметьте «Нет отчества»',
        })
      }
      const { officialIncome, totalIncome } = data
      if (
        typeof officialIncome === 'number' &&
        typeof totalIncome === 'number' &&
        totalIncome < officialIncome
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['totalIncome'],
          message: 'Общий доход не может быть меньше официального',
        })
      }
    },
    { when: () => true },
  )

export type ProfileInput = z.input<typeof profileSchema>
export type ProfileData = z.output<typeof profileSchema>
