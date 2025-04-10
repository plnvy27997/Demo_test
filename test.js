let firstName = 'Vy'; //string
let lastName = 'Phan'; //string
let age = 25; //number

if (firstName && lastName && age > 0) {
    let fullName = firstName + ' ' + lastName; //khai báo trong if, nếu if firstName, lastName thoả điều kiện thì mới cần đến fullName
    // console.log('Hello ', fullName, ' you are ', age, ' years old'); //truyền tham số
    // console.log('Hello ' + fullName + ' you are ' + age + ' years old'); //cộng chuỗi
    console.log(`Hello ${fullName}, you are ${age} years old.`); //cộng chuốijhbjhbhjkhj
}
// console.log(fullName); 
//dòng khai báo let fullName chỉ trong {} - nếu thay var thì dòng [9] có thể ra đúng kq
