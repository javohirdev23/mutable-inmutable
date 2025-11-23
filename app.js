// ==================== MASALA 1: forEach() ====================
// /**
//  * MASALA 1: Foydalanuvchilar ro'yxati
//  *
//  * TUSHUNCHA:
//  * Sizda foydalanuvchilar massivi bor. Har bir foydalanuvchining
//  * ism va yoshini konsolga chop etish kerak.

// const arr = [
//   { name: "Ali", age: 25 },
//   { name: "Laylo", age: 22 },
//   { name: "Vali", age: 28 },
// ];
// arr.forEach((user) => {
//   console.log(user.name, -user.age, "yosh");
// });

// Tushuncha
// Biz qilishimiz kerak bo'lgan ish consolga forEach() metodi bn arrayni ichidagi obyekt qiymatlarini chiqarish edi
// forEach uchun parametr bervolamiz user va log ga chiqarish uchun userdan foydalanamiz har bir qiymatni chaqirishdan oldin user qoyilishini sababi js uni oqiy olishi uchun
// agar (user.name, age,"yosh deydigan bolse js uni oqiy olmaydi va xatolik qaytaradi")

// ==================== MASALA 2: forEach() ====================
//  TUSHUNCHA:
//  Raqamlar massivi bor. forEach() yordamida har bir raqamni
//  2 ga ko'paytirilib, yangi massivga qo'shing.
//

// const number = [1, 2, 3, 4, 5, 6];
// let doubled = [];

// number.forEach((num) => {
//   doubled.push(num * 2);
// });
// console.log(doubled);

// Tushuntirish
// 2 ta ozgaruvchi ochilyapti birinchisiga raqamlar berilyapti 2-chisi bosh qolyapti forEach ga parametr berilyapti shu parametr ni doubledga push qilib qoyilyapti 2 ga kopaytirilgan holatda!

// ==================== MASALA 3: map() ====================
//  * TUSHUNCHA:
//  * Do'konning mahsulotlari ro'yxati bor. map() yordamida
//  * barcha mahsulotlarning narxini 20% ga qimmatroq qilish kerak.

// const products = [
//   { name: "olma", price: 5000 },
//   { name: "nok", price: 8000 },
//   { name: "anor", price: 12000 },
// ];
// const newProducts = products.map((product) => {
//   const name = product.name;
//   const price = product.price * 1.2;
//   return { name, price };
// });
// console.log(newProducts);

// Tushuntirish
// map() yangi array qaytaradi yani birinchi arraydagi malumotlarni boshqa arrayga kochirib beradi,
// bu yerda bizdan soralgan narsa dokondagi maxsulotlar narxinni 20% ga qimatroq qilish, biz qilgan ish map yordamida yangi array ochdik va maxsulot nomi ozgarmay qoshildi lekin narxiga 20% qoshib qoyildi!

// ==================== MASALA 4: map() ====================
// * TUSHUNCHA:
//  * Talabalar va ularning ballari massivi bor. map() yordamida
//  * har bir talabaning baholari massivini bitta satrga o'zgartiring.

// const students = [
//   { name: "Ahror", grades: [85, 90, 78] },
//   { name: "Nodira", grades: [92, 88, 95] },
// ];
// const result = students.map((student) => ({
//   name: student.name,
//   grades: student.grades.join(),
// }));
// console.log(result);

// Tushuncha
// grades ni orab turgan arreyni olib tashlashimiz kerak buning uchun map() dan foydalanamiz chunki yanngi arrayga otkazishimiz kerak
// name ozgarmasdan kochadi  grades ni join orqali stringa otakazvoldik! join() array ichidagi elementlarni stringa aylantirib vergul yoki biz () bergan belgi bilan ajratib beradi!

// ==================== MASALA 5: filter() ====================
//  * TUSHUNCHA:
//  * Foydalanuvchilar massivi bor. filter() yordamida faqat
//  * 20 yoshdan katta foydalanuvchilarni tanlang.

// const people = [
//   { name: "Ali", age: 18 },
//   { name: "Bobur", age: 25 },
//   { name: "Guli", age: 17 },
//   { name: "Davron", age: 30 },
// ];
// const adults = people.filter((person) => {
//   if (person.age >= 20) {
//     return true;
//   } else {
//     return false;
//   }
// });
// console.log(adults);

// Tushuntirish
//bunda ham filter() yangi arrey qaytaradi va bunda bizdan soralgan narsa 20 yoshdan kattalar uchun ruxsat degan narsa qilish kerak edi shuning uchun if else ishlatdik yani 20 yosh yoki undan katta bolsa true qaytaradi va filterdan otadi aks holatda false ota olmaydi!

// ==================== MASALA 6: filter() ====================
//  * TUSHUNCHA:
//  * Mahsulotlar massivida har bir mahsulotning "sold" (sotildi)
//  * xossasi bor. filter() yordamida faqat sotilgan mahsulotlarni
//  * ajratib oling.

// const inventory = [
//   { name: "Laptop", sold: true },
//   { name: "Telefon", sold: false },
//   { name: "Monitor", sold: true },
//   { name: "Sichqoncha", sold: false },
// ];

// const soldItems = inventory.filter((items) => {
//   if ((items.sold = true)) {
//     return true;
//   } else {
//     return false;
//   }
// });
// console.log(soldItems);

// Tushuncha
// filter yangi arrayga filterlab beradi yani biz if bilan faqat sotilgan mahsulotlarni true qil otkaz buyrugini berdik!

// ==================== MASALA 7: find() ====================

// const users = [
//   { id: 1, name: "Ali", email: "ali@mail.com" },
//   { id: 2, name: "Bobur", email: "bobur@mail.com" },
//   { id: 3, name: "Guli", email: "guli@mail.com" },
// ];
// const searchEmail = "bobur@mail.com";
// const user = users.find((el) => {
//   if (el.email === searchEmail) {
//     return true;
//   } else {
//     return false;
//   }
// });
// console.log(user);

// Tushuncha
// find buyam filterga oxshab yangi arrey qaytaradi bu yerda qidirilayotgan emailni chiqardik elementlar ichidagi email qidirayotgan emailimizga teng bo'lsa true aytaradi va loga shuni chiqaradi!

// ==================== MASALA 8: find() ====================

// const products = [
//   { id: 101, name: "Kitob", category: "O'qish" },
//   { id: 102, name: "Daftar", category: "Yozish" },
//   { id: 103, name: "Qalam", category: "Yozish" },
// ];
// const targetId = 102;

// const product = products.find((el) => {
//   if (el.id === 102) {
//     return true;
//   } else {
//     return false;
//   }
// });
// console.log(product);

// Bu massalla ham huddi yuqoridagidek bitta farqi bunda id ni qidirdik email ni orniga!

// ==================== MASALA 9: every() ====================

// const scores = [85, 72, 68, 90, 75];
// const passingGrade = 60;
// const allPassed = scores.every((score) => {
//   if (score >= passingGrade) {
//     return true;
//   } else {
//     return false;
//   }
// });
// console.log(allPassed, "Chunki hammasi 60 dan baland");

// Tushuntirish
// every() true false qaytaradi va elementlarni barini tekshirib chiqadi shartga mos yoki yoqligini tekshirish uchun
// biz bunga shart yozdik agar score teng yoki katta bosa true qaytarib beradi aks holatda false!

// ==================== MASALA 10: every() ====================

// const items = [
//   { name: "Kitob", stock: 5 },
//   { name: "Qalam", stock: 0 },
//   { name: "Daftar", stock: 3 },
// ];
// const inStock = items.every((item) => {
//   if (item.stock === 0) {
//     return false;
//   }
// });
// console.log(inStock, "chunki qalamning stock = 0");

//tushuntirish
// every arrayni ichidagi elementlarni tekshiradi va biz bu yerda stockni bor yoqligini tekshirdik va 0 xolatini bizga false yani yoq qilib chiqarib berdi!

// ==================== MASALA 11: some() ====================

// const students = [
//   { name: "Ali", score: 75 },
//   { name: "Bobur", score: 88 },
//   { name: "Guli", score: 92 },
// ];
// const excellentScore = 90;
// const hasExcellent = students.some((student) => {
//   if (student.score >= excellentScore) {
//     return true;
//   } else {
//     return false;
//   }
// });
// console.log(hasExcellent, "chunki Guli 92 olgan ");

// Tushuncha
//  90 dan yuqori ball olgan oquvchilarni aniqlaydi some metodi ga shart beramiz va consolga shu shart asosida elementlarni tekshirib mos keladiganini chiqaradi!

// ==================== MASALA 12: some() ====================

// const responses = [
//   { id: 1, status: "success" },
//   { id: 2, status: "success" },
//   { id: 3, status: "error" },
//   { id: 4, status: "success" },
// ];

// const hasError = responses.some((response) => {
//   if (response.status ="error") {
//     return false;
//   } else {
//     return true;
//   }
// });
// console.log(hasError, "chunki biron xato mavjud");

// Tushuntirish
// bu yerda status holatini aniqlash kerak edi aniqlandi shart yozildi aray ichidagi malumotlardan status error bolsa false chiqaradi!

// ==================== MASALA 13: map() + filter() ====================

// const products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Qalam", price: 1000 },
//   { name: "Monitor", price: 20000 },
//   { name: "Daftar", price: 2000 },
// ];

// const expensiveNames = products.filter((el) => {
//   if (el.price > 10000) {
//     return true;
//   } else {
//     return false;
//   }
// });
// const namesOnly = expensiveNames.map((user) => {
//   if (el.name) {
//     return el.name;
//   }
// });
// console.log(namesOnly);

// Tushuncha
//

// ==================== MASALA 14: find() + map() ====================

// const users = [
//   { id: 1, name: "Ali" },
//   { id: 2, name: "Bobur" },
// ];
// const articles = [
//   { id: 101, userId: 1, title: "Dasturlash" },
//   { id: 102, userId: 2, title: "Dizayn" },
//   { id: 103, userId: 1, title: "Web" },
// ];

// function userInformation() {
//   const splited = users.find((el) => {
//     if ((el.name = "Ali")) return el;
//     else return false;
//   });
//   const result = articles.filter((el) => {
//     if (el.userId === splited.id) return el;
//     else return false;
//   });
//   console.log(result);
// }
// userInformation();

// Tushuncha bu yerda Alini id orqali topib olindi fin() yordamida va shu id orqali qolgan barcha malumotlar topildi va console ga chiqarildi!


//=================== 15-massala ======================================


//   const students = [
//     { name: 'Ali', grades: [85, 90, 78] },
//     { name: 'Bobur', grades: [92, 88, 95] },
//     { name: 'Guli', grades: [70, 65, 68] } 
// ];
//   let studentAverages = [];

//  students.forEach(student => {
//     const score = student.grades.reduce((acc, grade) => acc + grade, 0);
//     const average = score / student.grades.length;
//     studentAverages.push({ name: student.name, average: average });  
// });
//  const topStudents = studentAverages
//     .filter(s => s.average > 80) 
//     .map(s => s.name);     
// console.log(topStudents);

// Tushuncha
//bu yerda  talabalarni ballarini ortachasini hissoblangan forEach() yordamida   va filter yordamida 80 baldan yuqorilar ajratib olindi va map yordamida yangi erreyga kochirildi!
