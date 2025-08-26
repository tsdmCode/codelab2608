/* opgave 1 */

console.group('opgave 1');
const todoApp = {
  listOne: {
    name: 'Indkøb',
    items: [{ text: 'Gør noget', done: false }],
  },
  listTwo: {
    name: 'Madlavning',
    items: [{ text: 'Gør noget', done: false }],
  },
};
console.groupEnd();
/* opgave 2 */
console.group('opgave 2');
console.log(todoApp);

function addItem(listKey, itemText) {
  const theList = todoApp[listKey];

  if (theList) {
    theList.items.push({ text: itemText, done: false });
  }

  console.log(todoApp);
}

addItem('listOne', 'Spis mad');

console.groupEnd();
/* opgave 3 */
console.group('opgave 3');
function toggleItemDone(listKey, itemNr) {
  //kan selvfølgelig også gøres uden -1 men her går jeg ud fra at vi laver det til en UI som ikke viser tingene zero-indexed
  const theList = todoApp[listKey];
  if (theList) {
    const theItem = theList.items[itemNr - 1];
    theItem.done = !theItem.done;
  }

  console.log(todoApp);
}

toggleItemDone('listOne', 1);
console.groupEnd();
