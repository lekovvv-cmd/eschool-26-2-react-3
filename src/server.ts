import type { ProfileData } from './schema'

export type Scenario = 'ok' | 'retry' | 'error' | 'fail'
export type ServerFieldError = { field: keyof ProfileData; message: string }
export type ServerResponse =
  | { status: 200 }
  | { status: 400; body: { status: 'error'; message: string } }
  | { status: 400; body: { status: 'retry'; fields: ServerFieldError[] } }
  | { status: 500 }

export async function submitProfile(
  data: ProfileData,
  scenario: Scenario,
): Promise<ServerResponse> {
  console.log('Данные анкеты', data)
  await new Promise((resolve) => setTimeout(resolve, 1000))
  switch (scenario) {
    case 'ok':
      return { status: 200 }
    case 'retry':
      return {
        status: 400,
        body: {
          status: 'retry',
          fields: [
            {
              field: 'lastName',
              message: 'Фамилия не совпадает с данными документа',
            },
            {
              field: 'birthDate',
              message: 'Проверьте дату рождения по документу',
            },
          ],
        },
      }
    case 'error':
      return {
        status: 400,
        body: {
          status: 'error',
          message: 'Анкета с такими данными уже зарегистрирована.',
        },
      }
    case 'fail':
      return { status: 500 }
  }
}
