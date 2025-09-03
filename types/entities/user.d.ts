type gender = 'male' | 'female'

interface IUserDto {
  id: string
  name: string
  lastname: string
  mobile: string
  birthDate: string
  gender: gender
  height: number | null
  weight: number | null
}
