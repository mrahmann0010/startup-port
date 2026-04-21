type ClassValue = string | number | boolean | undefined | null | ClassDictionary | ClassArray
interface ClassDictionary {
  [key: string]: boolean | undefined | null
}
interface ClassArray extends Array<ClassValue> {}

function toClassValue(value: ClassValue): string {
  if (!value) return ''

  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }

  if (Array.isArray(value)) {
    return value.map(toClassValue).filter(Boolean).join(' ')
  }

  return Object.entries(value)
    .filter(([, enabled]) => Boolean(enabled))
    .map(([className]) => className)
    .join(' ')
}

export function cn(...inputs: ClassValue[]) {
  return inputs.map(toClassValue).filter(Boolean).join(' ')
}
