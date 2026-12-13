import type { Task } from './model.ts'

// Допускаем только учебные демозадания, подходящие всему диапазону 14–17.
// Проверка не зависит от баллов, наличия профиля или пути открытия задания.
export function isEligible(task: Task): boolean {
  const policy = task.safety
  return (
    task.mode === 'demo' &&
    task.organizationStatus === 'unconfirmed' &&
    policy?.educational === true &&
    policy.personalData === false &&
    policy.interaction === 'teacher-group' &&
    Number.isInteger(policy.minAge) &&
    Number.isInteger(policy.maxAge) &&
    policy.minAge <= 14 &&
    policy.maxAge >= 17
  )
}
