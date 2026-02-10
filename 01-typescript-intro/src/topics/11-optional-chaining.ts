export interface Passeger {
    name: string;
    children?: string[];
}

const passenger1: Passeger = {
    name: 'Uriel'
}

const passenger2: Passeger = {
    name: 'Jesus',
    children: ['Julieta', 'Leonardo']
}   

const printChildren = ( passenger: Passeger) => {
    const howManyChildren = passenger.children?.length || 0;
    console.log(howManyChildren);
}

printChildren( passenger2 );