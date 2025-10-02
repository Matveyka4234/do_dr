let DateBirth = [2011, 7, 13];
console.log(DateBirth);
/*console.log(DateBirth[0]);
console.log(DateBirth[1]);
console.log(DateBirth[2]);*/
let DataNow = new Date();
console.log(DataNow);
let age = moment().diff(DateBirth, 'days');
let ages = moment().diff(DateBirth, 'years');
console.log("тебе сейчас: ", ages);
/*let number = 5.342567124;
console.log(Math.floor(number));
let number_two = -765;
console.log(Math.abs(number_two));
var x = Math.random();
console.log(var);*/
let NextBirthday = [2026, 7, 13];
console.log("ты родился:", DateBirth);
NextBirthday = new Date(2026, 6, 13);
let DayBeforeBirthday = moment().diff(NextBirthday, 'days');
let BeforeBirthdayInteger = Math.abs(DayBeforeBirthday)
console.log("до вашего дня рождения:", BeforeBirthdayInteger)
console.log("вам будет", ages+1, "через", BeforeBirthdayInteger, "дня")