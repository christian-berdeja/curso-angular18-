function classDecorator<T extends { new (...arg:any[]): {} }>(
// function classDecorator(
    constructor: T
) {
    return class extends constructor{
        newProperty = 'New Property';
        hello = 'override';
    }
}

@classDecorator
export class SuperClass {

    public myProperty: string = 'abc123';

    print() {
        console.log('Hola Mundo');
    }
}

console.log(SuperClass);

const myClass = new SuperClass();
console.log(myClass);

