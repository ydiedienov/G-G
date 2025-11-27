const concerts = [
    {
        id: 1,
        city: "Київ",
        place: "Docker-G Pub",
        countOfPeople: 250,
        date: {
            day: 25,
            month: 10,
            year: 2025
        },
        time: {
            hour: 19,
            minutes: 0
        }
    },
    {
        id: 2,
        city: "Львів",
        place: "!Festrupublic",
        countOfPeople: 400,
        date: {
            day: 1,
            month: 11,
            year: 2025
        },
        time: {
            hour: 20,
            minutes: 0
        }
    },
    {
        id: 3,
        city: "Одеса",
        place: "Зелен театр",
        countOfPeople: 700,
        date: {
            day: 9,
            month: 11,
            year: 2025
        },
        time: {
            hour: 19,
            minutes: 30
        }
    },
    {
        id: 4,
        city: "Харків",
        place: "ArtZavod",
        countOfPeople: 500,
        date: {
            day: 16,
            month: 11,
            year: 2025
        },
        time: {
            hour: 19,
            minutes: 0
        }
    }
];

const dataOfConcerts = new Promise((resolve, reject) => {
    if (concerts && concerts.length > 0) {
        resolve(concerts);
    } else {
        reject('No concert data available');
    }
});

export default dataOfConcerts;

