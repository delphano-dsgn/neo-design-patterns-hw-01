import { AbstractBook } from './AbstractBook';

export class Copy {
  private _book: AbstractBook;
  private _isAvailable: boolean;

  constructor(book: AbstractBook) {
    this._book = book;
    this._isAvailable = true;
  }

  public get book(): AbstractBook {
    return this._book;
  }

  public isCopyAvailable(): boolean {
    return this._isAvailable;
  }

  public setAvailable(status: boolean): void {
    this._isAvailable = status;
  }
}