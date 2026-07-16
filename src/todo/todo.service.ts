import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTodoDto } from './dto/create-todo.dto';

@Injectable()
export class TodoService {
  constructor(private readonly prisma: PrismaService) { }
  // получение всех задач
  async getAll(userId: string) {
    return await this.prisma.todo.findMany({
      where: {
        userId
      }
    })
  }


  async createTodo(userId: string, dto: CreateTodoDto) {
    const { title, desc, priority } = dto
    return this.prisma.todo.create({
      data: {
        title,
        desc,
        priority,
        user: {
          connect: { id: userId },
        },
      },
    });
  }

  async updateTodo(userId: string, change: { id: number; isCompleted: boolean }) {
    const { id, isCompleted } = change;
    return this.prisma.todo.updateMany({
      where: {
        id,
        userId,
      },
      data: {
        isCompleted,
      },
    });
  }
  async updateForm(userId: string, change: { id: number; title: string; desc: string }) {
    const { id, title, desc } = change;

    const todo = await this.prisma.todo.findFirst({
      where: { id, userId },
    });

    if (!todo) {
      throw new Error('Todo not found or access denied');
    }

    return this.prisma.todo.update({
      where: { id },
      data: { title, desc },
    });
  }


  async getCurrentTodo(id: number) {
    return this.prisma.todo.findUnique({
      where: {
        id
      }
    });
  }

  async deleteTodo(id: number) {
    return this.prisma.todo.delete({
      where: {
        id
      }
    });
  }
  async updateCalendar(dueDate: string, id: number) {
    return this.prisma.todo.update({
      where: { id },
      data: {
        dueDate: new Date(dueDate),
      },
    });
  }
  async search(query: string) {
    return this.prisma.todo.findMany({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
      },
    });
  }
}


