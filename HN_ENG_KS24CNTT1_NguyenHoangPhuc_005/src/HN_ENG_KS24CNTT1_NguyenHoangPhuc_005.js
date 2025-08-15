"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    id;
    name;
    email;
    phone;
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
    bookId;
    title;
    price;
    amount;
    type;
    isAvailable;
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
    transactionId;
    borrower;
    book;
    days;
    totalCost;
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
    items = [];
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
class LibraryManager {
    bookRepo = new GenericRepository();
    borrowerRepo = new GenericRepository();
    borrowingRepo = new GenericRepository();
    addBook(book) {
        this.bookRepo.add(book);
        console.log("Đã thêm sách vào thư viện");
    }
    addBorrower(id, name, email, phone) {
        const p = new Person(id, name, email, phone);
        this.borrowerRepo.add(p);
        console.log("Đã thêm người mượn sách");
        return p;
    }
    borrowBook(bookId) {
        if ()
            ;
    }
    returnBook(bookId) {
    }
    listAvailableBook() {
    }
    listBorrowingByCustomer(customerId) {
    }
    calculateTotalRevenue() {
    }
}
const manager = new LibraryManager();
let choice = 0;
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
    console.log(Number(prompt("Nhập lựa chọn của bạn: ") ?? 10));
    switch (choice) {
        case 1: {
            const id = Number(prompt("Nhập id của người mượn: ") ?? "");
            const name = (prompt("Nhập tên của người mượn: ") ?? "").trim();
            const email = (prompt("Nhập email của người mượn: ") ?? "").trim();
            const phone = (prompt("Nhập sdt của người mượn") ?? "").trim();
            manager.addBorrower(id, name, email, phone);
            break;
        }
        case 2:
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
//# sourceMappingURL=HN_ENG_KS24CNTT1_NguyenHoangPhuc_005.js.map