import { IsString, MinLength } from "class-validator"

export class CreateTodoDto {
    @IsString({ message: "Заголовок должен быть строкой " })
    @MinLength(1, { message: 'Заголовок должен иметь хотя бы 1 символ' })
    title: string
    desc: string
    priority: number
}