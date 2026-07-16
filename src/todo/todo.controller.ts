import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { User } from './decorators/user.decorator';

@Controller()
export class TodoController {
  constructor(private readonly todo: TodoService) { }
  @Get('inbox')
  @UseGuards(JwtAuthGuard)
  async hi(@User() user: any) {
    return await this.todo.getAll(user.id)
  }


  @Get('search')
  async search(@Query('q') query: string) {
    return this.todo.search(query);
  }
  @Get(':id')
  async getTodo(@Param('id') id: number) {
    return await this.todo.getCurrentTodo(id)
  }
  @Post('addTodo')
  @UseGuards(JwtAuthGuard)
  async createTodo(@User() user: any, @Body() dto: CreateTodoDto) {
    return this.todo.createTodo(user.id, dto);
  }
  @Patch('updateComplete')
  @UseGuards(JwtAuthGuard)
  async updateTodo(@User() user: any, @Body() change: { id: number, isCompleted: boolean }) {
    return this.todo.updateTodo(user.id, change);
  }
  @Patch('updateForm')
  @UseGuards(JwtAuthGuard)
  async updateForm(@User() user: any, @Body() change: { id: number, title: string, desc: string }) {
    return this.todo.updateForm(user.id, change);
  }

  @Get('inbox/:id')
  @UseGuards(JwtAuthGuard)
  async getCurrentTodo(@Param('id') id: number) {
    return this.todo.getCurrentTodo(+id)
  }
  @Delete('delete/:id')
  @UseGuards(JwtAuthGuard)
  async deleteTodo(@Param('id') id: number) {
    return this.todo.deleteTodo(+id)
  }

  @Patch('updateCalendar/:id')
  @UseGuards(JwtAuthGuard)
  async updateCalendar(@User() user: any, @Param('id') id: string,
    @Body('dueDate') dueDate: string) {
    return this.todo.updateCalendar(dueDate, +id)
  }


}
