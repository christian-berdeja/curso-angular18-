

interface AudioPlayer {
    audioVolumen: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolumen: 90,
    songDuration: 36,
    song: 'Mess',
    details: {
        author: 'Ed Sheeran',
        year: 2015
    }
}

// const { audioVolumen: volumen, songDuration: duration, song, details } = audioPlayer;
// const { author, year } = details

// console.log('Volumen: ', volumen );
// console.log('Diration: ', duration );
// console.log('Song: ', song );
// console.log('Author: ', author );
// console.log('Year: ', year );

const [,, trunks = 'No hay personaje' ]: string[] = ['Goku', 'Vegeta', 'Trunks'];

console.log('Personaje: ', trunks);





export {};