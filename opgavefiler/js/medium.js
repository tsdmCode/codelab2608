/* Opgave 1*/
console.group('opgave 1');

const data = {
  items: ['element1', 'element2', 'element3', 'element4', 'element5'],
};

data.items.push('Element6');
console.log(data.items);
console.groupEnd();

/*opgave 2*/
console.group('opgave 2');
data.items.splice(1, 1);
console.log(data.items);
console.groupEnd();

/*opgave 3*/
console.group('opgave 3');
data.items[2] = 'changed';
console.log(data.items);
console.groupEnd();
