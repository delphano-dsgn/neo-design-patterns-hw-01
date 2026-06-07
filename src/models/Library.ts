import { Author } from './Author';
import { AbstractBook } from './AbstractBook';
import { Copy } from './Copy';
import { Reader } from './Reader';

export class Library {
  private _authors: Author[] = [];
  private _books: AbstractBook[] = [];
  private _copies: Copy[] = [];
  private _readers: Reader[] = [];

  public addAuthor(author: Author): void {
    this._authors.push(author);
  }

  public addBook(book: AbstractBook): void {
    this._books.push(book);
  }

  public addCopy(copy: Copy): void {
    this._copies.push(copy);
  }

  public addReader(reader: Reader): void {
    this._readers.push(reader);
  }

  public getAvailableCopies(): Copy[] {
    return this._copies.filter(copy => copy.isCopyAvailable());
  }

  public findBooksByAuthor(authorName: string): AbstractBook[] {
    const author = this._authors.find(a => a.name.toLowerCase() === authorName.toLowerCase());
    return author ? author.books : [];
  }
}