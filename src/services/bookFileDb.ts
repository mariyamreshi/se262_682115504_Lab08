import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {

  if (!fs.existsSync(dbPath)) {
    const dir = path.dirname(dbPath);
    fs.mkdirSync(dir, { recursive: true });
    
  }
  const text = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(text);
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  const json = JSON.stringify(db, null, 2);
  fs.writeFileSync(dbPath, json, "utf-8");
}


export function readBooks(): Book[] {
  // TODO 3: return readDb().books
    return readDb().books;  // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  if (!bookName.trim()) {
  throw new Error("Book name cannot be empty");
}
  // - read db
const db = readDb();
  // - find max bookNo
const next =
  db.books.length === 0
    ? 1
    : Math.max(...db.books.map(b => b.bookNo)) + 1;
  // - create newBook { bookNo: max+1, bookName }
const newBook: Book = {
  bookNo: next,
  bookName
};
  // - push, write db
db.books.push(newBook);
writeDb(db);
  // - return newBook
return newBook;
 // TODO 4
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const originalLength = db.books.length;

  db.books = db.books.filter(b => b.bookNo !== bookNo);

  if (db.books.length === originalLength) {
    return false; 
  }

  writeDb(db);
  return true;
}
