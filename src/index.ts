function findElement<T>(arr: T[], target: T): number {
  return arr.indexOf(target);
}

const numbers: number[] = [1, 2, 3, 4, 5];
const target: number = 3;
const index: number = findElement(numbers, target);

console.log(`Индекс элемента ${target} в массиве: ${index}`);

function mergeObjects<T extends object, U extends object>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const person1 = { name: 'Alice', age: 30 };
const person2 = { age: 25, city: 'New York' };
const mergedPerson = mergeObjects(person1, person2);

console.log(mergedPerson);
