

export class Person {

    // public name: string;
    // private address: string;

    constructor(
        public firstName: string,
        public lastName: string,
        private address: string = 'No address'
    ) {}    
}

// export class Heroe extends Person {

//     constructor(
//         public alterEgo: string,
//         public age: number,
//         public realName: string
//     ) {
//         super( realName, 'New York')
//     }
// }

export class Heroe {

    // public person: Person;

    constructor(
        public alterEgo: string,
        public age: number,
        public realName: string
    ) {
        
    }
}

const tony = new Person('Tony', 'Stark', 'New York')
const ironman = new Heroe('ironman', 45, 'Tony');
console.log(ironman);