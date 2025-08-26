/* opgave 1 */

const person = {
  name: 'Jørgen',
  age: 49,
  job: 'Advokat',
};
console.group('opgave 1');
console.log(person);
console.groupEnd();

/* opgave 2 */
console.group('opgave 2');
console.log(person.name);
console.log(person.job);
console.log(
  `${person.name} er ${
    person.age
  } år gammel. Til daglig arbejder han som ${person.job.toLowerCase()} for Henrik Sass Larsen.`
);
console.groupEnd();

/* opgave 3 */
console.group('opgave 3');
delete person.age;
console.log(person);
console.groupEnd();
