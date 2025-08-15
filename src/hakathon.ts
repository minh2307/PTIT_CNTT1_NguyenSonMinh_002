class Member {
  memberId: number;
  name: string;
  contact: string;
  borrowedItems: LibraryItem[];

  constructor(
    memberId: number,
    name: string,
    contact: string,
    borrowedItems: LibraryItem[]
  ) {
    this.borrowedItems = borrowedItems;
    this.contact = contact;
    this.memberId = memberId;
    this.name = name;
  }

  getDetails() {
    let brrowedItems: string = "";
    let isAvailable: string;
    this.borrowedItems.forEach((e) => {
      isAvailable = e.isAvailable ? "Có sẵn" : "Đã cho mượn";
      brrowedItems += `Id: ${e.id} - Title: ${e.title} - IsAvalable: ${isAvailable} \n`;
    });
    alert(
      `MeberId: ${this.memberId} - Name: ${this.name} - Contact: ${this.contact}\n ${brrowedItems}`
    );
  }
}

abstract class LibraryItem {
  id: number;
  title: string;
  isAvailable: boolean;

  constructor(id: number, title: string, isAvailable: boolean) {
    this.id = id;
    this.title = title;
    this.isAvailable = isAvailable;
  }

  borrowItem() {
    this.isAvailable = false;
    alert("Đã đánh dấu thành công tài liệu đã được mượn.");
  }

  retuenItem() {
    this.isAvailable = true;
    alert("Đã đánh dấu thành công tài liệu đã được trả.");
  }

  abstract calculateLateFee(daysOverdue: number): number;

  abstract getLoanPeriod(): number;

  abstract getItemType(): string;
}

class Book extends LibraryItem {
  author: string;

  constructor(id: number, title: string, isAvailable: boolean, author: string) {
    super(id, title, isAvailable);
    this.author = author;
  }

  calculateLateFee(daysOverdue: number): number {
    return daysOverdue * 10000;
  }

  getLoanPeriod(): number {
    return 30;
  }

  getItemType(): string {
    return "Sách";
  }
}

class Magazine extends LibraryItem {
  issueNumber: number;

  constructor(
    id: number,
    title: string,
    isAvailable: boolean,
    issueNumber: number
  ) {
    super(id, title, isAvailable);
    this.issueNumber = issueNumber;
  }

  calculateLateFee(daysOverdue: number): number {
    return daysOverdue * 5000;
  }

  getLoanPeriod(): number {
    return 7;
  }

  getItemType(): string {
    return "Tạp chí";
  }
}

class Loan {
  loanId: number;
  member: Member;
  item: LibraryItem;
  dueDate: string;
  isReturned: boolean;

  constructor(
    loanId: number,
    member: Member,
    item: LibraryItem,
    dueDate: string,
    isReturned: boolean
  ) {
    this.dueDate = dueDate;
    this.isReturned = isReturned;
    this.item = item;
    this.loanId = loanId;
    this.member = member;
  }

  getDetails() {
    let isReturned = this.isReturned ? "Đã được trả lại" : "Chưa được trả lại";
    alert(
      `LoanId: ${this.loanId} - Member: ${this.member.getDetails()} - Item: ${
        this.item
      } - Dudate: ${this.dueDate} - isReturned: ${isReturned}`
    );
  }
}

class Library {
  items: LibraryItem[];
  members: Member[];
  loans: Loan[];
  constructor(items: LibraryItem[], members: Member[], loans: Loan[]) {
    this.items = items;
    this.loans = loans;
    this.members = members;
  }

  addItem(item: LibraryItem) {
    this.items.push(item);
  }

  addMember(name: string, contact: string) {
    let newMember = new Member(memberId++, name, contact, []);

    this.members.push(newMember);
  }

  borrowItem(memberId: number, itemId: number): Loan | null {
    let findMember = this.members.find((e) => e.memberId === memberId);
    let findItem = this.items.find((e) => e.id === itemId);

    if (!findItem || !findMember) {
      alert("Không tìm thấy được khách hàng hoặc tài liệu.");
      return null;
    } else {
      let date = new Date();
      let newLoan = new Loan(
        loanId++,
        findMember,
        findItem,
        String(date),
        false
      );

      findMember.borrowedItems.push(findItem);

      return newLoan;
    }
  }

  returnItem(itemId: number): number {
    let findItem = this.items.find((e) => e.id === itemId);
    if (!findItem) {
      alert("Không tìm thấy tài liệu");
    } else {
      findItem?.retuenItem();
    }

    return 1;
  }

  listAvailableItems() {
    let items = this.items.filter((e) => e.isAvailable === true);
    let displays: string = "";
    items.forEach((e) => {
      displays += `Id: ${e.id} - Title: ${e.title}`;
    });
    alert(`Các danh sách tài liệu đang có sẵn: \n` + displays);
  }

  calculateTotalLateFees() {}

  // getItemTypeCount() {
  //   this.items.reduce((acc, e) => {

  //   }, 0);
  // }

  listMemberLoans(memberId: number) {
    let a = this.loans.find((e) => e.member.memberId === memberId);
    if (!a) {
      alert("Không tìm thấy khách hàng nào có id đã mượn tài liệu");
    } else {
      a.getDetails();
    }
  }

  updateItemTitle(itemId: number, newTitle: string): void {
    const index = this.items.findIndex((i) => i.id === itemId);
    if (index >= 0) this.items[index].title = newTitle;
  }

  findEntityById<T extends { id?: number; memberId?: number }>(
    collection: T[],
    id: number
  ): T | undefined {
    return collection.find((e) => e.id === id || e.memberId === id);
  }
}

let memberId: number = 0;
let loanId: number = 0;
let choice: number = 0;
let itemId: number = 0;
let library = new Library([], [], []);
do {
  choice = Number(
    prompt(`
    1. Thêm thành viên mới. 
    2. Thêm Tài liệu.
    3. Mượn tài liệu.
    4. Trả tài liệu. 
    5. Hiển thị danh sách tài liệu có sẵn.
    6. Hiển thị danh sách tài liệu đang mượn của một thành viên.
    7. Tính và hiển thị tổng phí phạt đã thu .
    8. Thống kê số lượng từng loại tài liệu.
    9. Cập nhập tiêu đề 1 tài liệu.
    10. Tìm kiếm thành viên hoặc tài liệu theo Id.
    11. Thoát chương trình.
    Nhập vào lựa chọn của bạn: \n`)
  );
  switch (choice) {
    case 1:
      let name = String(prompt("Nhập tên: "));
      let contact = String(prompt("Nhập vào liên hệ(SĐT hoặc email"));
      library.addMember(name, contact);
      break;
    case 2:
      let typeBook = Number(
        prompt(`1. Sách.
        2. Tạp chí.
        Nhập lựa chọn của bạn`)
      );

      let title = String(prompt("Nhập tên tài liệu:"));
      if (typeBook === 1) {
        let author = String(prompt("Nhập tên tác giả:"));
        library.addItem(new Book(itemId++, title, true, author));
      } else {
        let issueNumber = Number(prompt("Nhập số kỳ: "));
        library.addItem(new Magazine(itemId, title, true, issueNumber));
      }

      alert("Đã thêm tài liệu thành công");
      break;
    case 3:
      let memberId = Number(prompt("Nhập vào id khách hàng:"));
      let itemIdBr = Number(prompt("Nhập vào id tài liệu:"));

      const loan = library.borrowItem(memberId, itemIdBr);

      loan ? alert("Mượn thành công") : alert("Không thể mượn");
      break;
    case 4:
      break;
    case 5:
      library.listAvailableItems();
      break;
    case 6:
      let itId = Number(prompt("Nhâp vào id "));
      break;
    case 7:
      break;
    case 8:
      break;
    case 9:
      let itemIdUp = Number(prompt("Nhâp vào id "));
      let newTitle = String(prompt("Nhập vào tên tác phẩm muốn cập nhập:"));
      library.updateItemTitle(itemIdUp, newTitle);
      console.log("Đã cập nhật");
      break;
    case 10:
      let id = Number(prompt("Nhập vào id:"));
      const entity = library.findEntityById(
        [...library.items, ...library.members],
        id
      );
      alert(entity ? entity : "Không tìm thấy");
      break;
    case 11:
      alert("Thoát khỏi chương trình");
      break;
    default:
      alert("Mời bạn nhập lại.");
      break;
  }
} while (choice != 11);
