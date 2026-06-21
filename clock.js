const date = new Date();
console.log(date);

const hours = date.getHours();
console.log(hours);

const minutes = date.getMinutes();
console.log(minutes);



const weekdays = ['sun','mon','tue','wed','thrus','fri','sat']
const day = date.getDay();
console.log(day);
console.log(weekdays[day]);

const months = ['jan','feb','mar','april','may','june','july','aug','sep','oct','nov','dec']
const month = date.getMonth();
console.log(month);

const year = date.getFullYear();
console.log(year);

