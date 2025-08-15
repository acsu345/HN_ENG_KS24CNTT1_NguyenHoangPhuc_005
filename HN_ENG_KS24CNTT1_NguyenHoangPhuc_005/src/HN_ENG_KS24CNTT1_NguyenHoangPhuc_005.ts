class Person{
    private id : number;
    private name: string;
    private email: string;
    private phone: string;
    constructor(id: number, name:string, email:string, phone: string){
        this.id=id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails():void{
        console.log(`ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`);
    }
}
abstract class Book{
    private bookId: number
    title: string;
    price : number;
    amount: number;
    type : string;
    isAvailable : boolean;
    constructor(bookId: number, title: string, price: number, amount: number, type: string, isAvailable: boolean){
        this.bookId = bookId;
        this.title = title;
        this.price = price;
        this.amount = amount;
        this.type = type;
        this.isAvailable = true;
    }
    borrowBook(){
        if(this.amount<0){
            return this.isAvailable = false;
        }else{
            this.amount += -1;
        }
    }
    returnBook(){
        this.amount += 1;
        return this.isAvailable = true;
    }
    abstract calculateLateFee(daysLate: number): number;
    abstract getType(): "Fiction" | "Science" | "History"
}
class FictionBook extends Book{
    calculateLateFee(daysLate: number): number {
        return 5000 * daysLate;
    }
    getType(): "Fiction" {
        return "Fiction"
    }
}
class ScienceBook extends Book{
    calculateLateFee(daysLate: number): number {
        return 10000* daysLate;
    }
    getType():"Science" {
        return "Science"
    }
}
class HistoryBook extends Book{
    calculateLateFee(daysLate: number): number {
        return 7000*daysLate;
    }
    getType():"History" {
        return"History"
    }
}
class Borrowing{
    transactionId: number;
    borrower : Person;
    book : Book;
    days: number;
    totalCost : number;
    constructor(transactionId :number, borrower : Person, book: Book, days: number, totalCost: number){
        this.transactionId = transactionId;
        this.borrower = borrower;
        this.book = book;
        this.days= days;
        this.totalCost = totalCost;
    }
    getDetail():void{
        console.log(`ID: ${this.transactionId}, Borrower: ${this.borrower}, Book: ${this.book}, Days: ${this.days}, Total Cost: ${this.totalCost}`);
        
    }
}
class GenericRepository<T extends Record<string, any>>{
    items : T[] = [];
    add(item: T):void{
        this.items.push(item)
    }
    getAll():T[]{
        return this.items;
    }
}
class LibraryManager{
    public bookRepo =new  GenericRepository<Book>();
    public borrowerRepo = new GenericRepository<Person>();
    public borrowingRepo = new GenericRepository<Borrowing>();
    addBook(book: Book): void{
        this.bookRepo.add(book);
        prompt("Đã thêm sách vào thư viện");
        
    }
    addBorrower(id: number, name: string, email: string, phone: string): Person{
        const p = new Person(id, name, email,phone);
        this.borrowerRepo.add(p);
        prompt("Đã thêm người mượn sách");
        return p;
        
    }
    borrowBook(bookId : number, title: string, price: number, amount: number, day: number): Borrowing{
        const book = this.bookRepo;
        if(amount <= 0 ){
            prompt("Khong the muon sach");
        
        }
        const cost = amount * price;
        
    }
    returnBook(bookId: number): void{
    }
    listAvailableBook(): void{
        const book = this.bookRepo.getAll().filter(b => b.amount > 0 )
    }
    listBorrowingByCustomer(customerId: number): void{

    }
    calculateTotalRevenue(): number{

    }
    showAll():void{
        const person = this.borrowerRepo;
        person.forEach(element => {
            
        });
    }
}   
const manager = new LibraryManager();
let choice : number;
do{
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
    choice = Number(prompt("Nhập lựa chọn của bạn: ") ?? 10);
    switch(choice){
        case 1:{ 
            const id = Number(prompt("Nhập id của người mượn: ") ?? "");
            const name = (prompt("Nhập tên của người mượn: ") ?? "").trim();
            const email = (prompt("Nhập email của người mượn: ") ?? "").trim();
            const phone = (prompt("Nhập sdt của người mượn") ?? "").trim();
            manager.addBorrower(id, name, email, phone)
            break;
        }
        case 2: 
            const  bookId  = Number(prompt("Nhập id của sách: ") ?? "");
            const title = (prompt("Nhập tiêu đề sách: ") ?? "").trim();
            const price = Number(prompt("Nhập giá thuê sách: ")?? "");
            const amount =Number(prompt("Nhập số lượng sách: ") ?? "");
            const type = (prompt("Nhập thể loại sách(1. Fiction, 2. Science, 3. History): ") ?? ""). trim();
            let book : Book;
            if(type === "1"){
                book = new FictionBook(bookId, title, price, amount, type, false);
            }else if(type === "2"){
                book = new ScienceBook(bookId, title, price, amount, type, false);
            }else{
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
    
    
}while(choice !== 10)