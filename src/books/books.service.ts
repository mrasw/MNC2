import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BooksService {

  constructor(
    @InjectRepository(Book)
    private booksRepository: Repository<Book>
  ) {}


  async create(bookData: Partial<Book>): Promise<Book>{
    const book = this.booksRepository.create(bookData)
    return await this.booksRepository.save(book)
  }

  async findAll(): Promise<Book[]>{
    return await this.booksRepository.find()
  }

  async findOne(id: number): Promise<Book>{
    const book = await this.booksRepository.findOne({where: {id}})

    if(!book){
      throw new NotFoundException(`Book with ID ${id} not found`)
    }
    return book
  }

  async update(id: number, updateData: Partial<Book>): Promise<Book>{

    const book = await this.findOne(id)
    Object.assign(book, updateData)
    return await this.booksRepository.save(book)
  }

  async remove(id: number): Promise<void>{
    const result = await this.booksRepository.delete(id)

    if(result.affected === 0){
      throw new NotFoundException(`Book with ID ${id} not found`)
    }
  }

  async findByAuthor(author: string): Promise<Book[]>{
    return await this.booksRepository.find({
      where: {author},
      order: {price: 'ASC'}
    })
  }

  // create(createBookDto: CreateBookDto) {
  //   return 'This action adds a new book';
  // }

  // findAll() {
  //   return `This action returns all books`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} book`;
  // }

  // update(id: number, updateBookDto: UpdateBookDto) {
  //   return `This action updates a #${id} book`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} book`;
  // }
}
