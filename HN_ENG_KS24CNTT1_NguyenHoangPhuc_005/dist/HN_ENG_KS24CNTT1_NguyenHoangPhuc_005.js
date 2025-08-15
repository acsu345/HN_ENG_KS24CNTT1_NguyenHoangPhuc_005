"use strict";
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
class Person {
    constructor(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`);
    }
}
class Book {
    constructor(bookId, title, price, amount, type, isAvailable) {
        this.bookId = bookId;
        this.title = title;
        this.price = price;
        this.amount = amount;
        this.type = type;
        this.isAvailable = true;
    }
    borrowBook() {
        if (this.amount < 0) {
            return this.isAvailable = false;
        }
        else {
            this.amount += -1;
        }
    }
    returnBook() {
        this.amount += 1;
        return this.isAvailable = true;
    }
}
class FictionBook extends Book {
    calculateLateFee(daysLate) {
        return 5000 * daysLate;
    }
    getType() {
        return "Fiction";
    }
}
class ScienceBook extends Book {
    calculateLateFee(daysLate) {
        return 10000 * daysLate;
    }
    getType() {
        return "Science";
    }
}
class HistoryBook extends Book {
    calculateLateFee(daysLate) {
        return 7000 * daysLate;
    }
    getType() {
        return "History";
    }
}
class Borrowing {
    constructor(transactionId, borrower, book, days, totalCost) {
        this.transactionId = transactionId;
        this.borrower = borrower;
        this.book = book;
        this.days = days;
        this.totalCost = totalCost;
    }
    getDetail() {
        console.log(`ID: ${this.transactionId}, Borrower: ${this.borrower}, Book: ${this.book}, Days: ${this.days}, Total Cost: ${this.totalCost}`);
    }
}
class GenericRepository {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
class LibraryManager {
    constructor() {
        this.bookRepo = new GenericRepository();
        this.borrowerRepo = new GenericRepository();
        this.borrowingRepo = new GenericRepository();
    }
    addBook(book) {
        this.bookRepo.add(book);
        prompt("Đã thêm sách vào thư viện");
    }
    addBorrower(id, name, email, phone) {
        const p = new Person(id, name, email, phone);
        this.borrowerRepo.add(p);
        prompt("Đã thêm người mượn sách");
        return p;
    }
    borrowBook(bookId, title, price, amount, day) {
        const book = this.bookRepo;
        if (amount <= 0) {
            prompt("Khong the muon sach");
        }
        const cost = amount * price;
    }
    returnBook(bookId) {
    }
    listAvailableBook() {
        const book = this.bookRepo.getAll().filter(b => b.amount > 0);
    }
    listBorrowingByCustomer(customerId) {
    }
    calculateTotalRevenue() {
    }
    showAll() {
        const person = this.borrowerRepo;
        person.forEach(element => {
        });
    }
}
const manager = new LibraryManager();
let choice;
do {
    console.log("------Library Menu------");
    console.log(`1. Thêm Người mượn
        2. Thêm sách
        3. Cho mượn sách
        4. Hiển thị toàn bộ người mượn
        5. Trả sách
        6. Hiển thị toàn bộ sách có thể mượn
        7. Hiển thị toàn bộ sách của người mượn
        8. Tính tổng daonh thu
        9. Đếm số lượng sách theo từng thể loại
        10. Thoat chương trinh`);
    choice = Number((_a = prompt("Nhập lựa chọn của bạn: ")) !== null && _a !== void 0 ? _a : 10);
    switch (choice) {
        case 1: {
            const id = Number((_b = prompt("Nhập id của người mượn: ")) !== null && _b !== void 0 ? _b : "");
            const name = ((_c = prompt("Nhập tên của người mượn: ")) !== null && _c !== void 0 ? _c : "").trim();
            const email = ((_d = prompt("Nhập email của người mượn: ")) !== null && _d !== void 0 ? _d : "").trim();
            const phone = ((_e = prompt("Nhập sdt của người mượn")) !== null && _e !== void 0 ? _e : "").trim();
            manager.addBorrower(id, name, email, phone);
            break;
        }
        case 2:
            const bookId = Number((_f = prompt("Nhập id của sách: ")) !== null && _f !== void 0 ? _f : "");
            const title = ((_g = prompt("Nhập tiêu đề sách: ")) !== null && _g !== void 0 ? _g : "").trim();
            const price = Number((_h = prompt("Nhập giá thuê sách: ")) !== null && _h !== void 0 ? _h : "");
            const amount = Number((_j = prompt("Nhập số lượng sách: ")) !== null && _j !== void 0 ? _j : "");
            const type = ((_k = prompt("Nhập thể loại sách(1. Fiction, 2. Science, 3. History): ")) !== null && _k !== void 0 ? _k : "").trim();
            let book;
            if (type === "1") {
                book = new FictionBook(bookId, title, price, amount, type, false);
            }
            else if (type === "2") {
                book = new ScienceBook(bookId, title, price, amount, type, false);
            }
            else {
                book = new HistoryBook(bookId, title, price, amount, type, false);
            }
            manager.addBook(book);
            break;
        case 3:
            break;
        case 4:
            break;
        case 5:
            break;
        case 6:
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            break;
        case 10:
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Xin vui lòng chọn lại");
    }
} while (choice !== 10);
