import dataOfConcerts from '../data/concerts.js';

// Burger Menu

document.querySelector('.burger-btn').addEventListener('click', () => {
    document.querySelector('.header').classList.toggle('active');
    document.querySelector('.burger-btn').classList.toggle('active');
});

// Кнопка в Hero section

document.querySelector('.hero .btn').addEventListener('click', () => {
    document.querySelector('#concerts-section').scrollIntoView({
        behavior: 'smooth'
    });
});

let concertsArray = [];

dataOfConcerts
    .then(concerts => {
        // Запис даних про концерти в окрему змінну для подальшого використання
        concertsArray = concerts;
        // Створення таблиці з концертами
        concerts.forEach(concert => {
            document.querySelector('.table__body').append(createConcertRow(concert));
        });

        // Обробка при натисканні на кнопки таблиці
        eventListenerTablesButtons();
    })
    .catch(error => {
        console.error('Error fetching concert data:', error);
    })
    .finally(() => {
        console.log('Finished attempting to fetch concert data.');
    });


function createConcertRow(concert) {
    const {
        id,
        city,
        place,
        countOfPeople,
        date: { day, month, year },
        time: { hour, minutes }
    } = concert;

    const tr = document.createElement('tr');
    const cityAndPlaceTd = document.createElement('td');
    cityAndPlaceTd.textContent = `${city} — ${place}`;
    const countOfPeopleTd = document.createElement('td');
    countOfPeopleTd.textContent = `${countOfPeople}`;
    const dateAndTimeTd = document.createElement('td');
    dateAndTimeTd.textContent = `${countOfNumbers(day)}.${countOfNumbers(month)}.${countOfNumbers(year)}, ${countOfNumbers(hour)}:${countOfNumbers(minutes)}`;
    const buttonTd = document.createElement('td');
    const bookingBtn = document.createElement('button');
    bookingBtn.className = 'btn btn-primary';
    bookingBtn.textContent = 'Замовити квиток';
    bookingBtn.id = `book-btn-${id}`;
    buttonTd.append(bookingBtn);
    tr.append(cityAndPlaceTd, countOfPeopleTd, dateAndTimeTd, buttonTd);

    return tr;
}

function countOfNumbers(num) {
    return num < 10 ? '0' + num : num;
}

// Обробка подій при натисканні кнопки "Замовити квиток"

function eventListenerTablesButtons() {
    const bookButtons = document.querySelectorAll('[id^="book-btn-"]');
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const id = Number(event.target.id.split('-')[2]);
            const concertWithId = concertsArray.find((obj) => obj.id === id);
            displayBookingPopup(concertWithId);
        });
    });
}

const bookingPopup = document.querySelector('.popup--booking');

function displayBookingPopup(concert) {
    const {
        city,
        place,
        date: { day, month, year },
        time: { hour, minutes }
    } = concert;

    bookingPopup.classList.add('open');
    bookingPopup.style.visibility = 'visible';

    const locationSpan = document.querySelector('.concert-info__field--location .concert-info__text');
    const dateSpan = document.querySelector('.concert-info__field--date .concert-info__text');
    locationSpan.textContent = `${city} — ${place}`;
    dateSpan.textContent = `${countOfNumbers(day)}.${countOfNumbers(month)}.${countOfNumbers(year)}, ${countOfNumbers(hour)}:${countOfNumbers(minutes)}`;
    const seatsBlock = document.querySelector('.seats');
    seatsBlock.innerHTML = '';
    for (let i = 1; i <= 256; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.id = `seat-place-${i}`;
        seatsBlock.append(seat);
    }
}

// Обробка подій у модальному вікні

const popupCloseBtn = document.querySelector('.popup__close-btn');
// const seatsPlaces = document.querySelectorAll('.seat');
// const standSections = document.querySelectorAll('.stand-section');
const wrapInputCountOfPeople = document.querySelector('.form-input-wrap--number');
const inputCountOfPeople = document.querySelector('.form-input-wrap--number .form-input');
const buttonsForChangeCount = document.querySelectorAll('.input-num-btn');

bookingPopup.addEventListener('click', (event) => {
    const element = event.target;
    const seatsPlaces = document.querySelectorAll('.seat');
    const standSections = document.querySelectorAll('.stand-section');
    if (element === popupCloseBtn) {
        closeAllPopup();
    } else if (Array.from(seatsPlaces).includes(element)) {
        inputCountOfPeople.classList.add('valid');
        standSections.forEach(seat => seat.classList.remove('selected'));
        element.classList.toggle('selected');
        wrapInputCountOfPeople.classList.add('disabled');
        const count = Array.from(seatsPlaces).filter(seat => seat.classList.contains('selected'));
        inputCountOfPeople.value = count.length;
        const selectedPlaces = Array.from(seatsPlaces)
            .filter(place => place.classList.contains('selected'))
            .map(place => place.id);
        inputCountOfPeople.setAttribute('data-selected-place', selectedPlaces.join(', '));
    } else if (Array.from(standSections).includes(element)) {
        inputCountOfPeople.classList.add('valid');
        seatsPlaces.forEach(seat => seat.classList.remove('selected'));
        element.classList.toggle('selected');
        if ((Array.from(standSections).some(element => element.classList.contains('selected')))) {
            wrapInputCountOfPeople.classList.remove('disabled');
        } else {
            wrapInputCountOfPeople.classList.add('disabled');
        }
        inputCountOfPeople.value = 1;
        const selectedPlaces = Array.from(standSections)
            .filter(place => place.classList.contains('selected'))
            .map(place => place.id);
        inputCountOfPeople.setAttribute('data-selected-place', selectedPlaces.join(', '));
    } else if (Array.from(buttonsForChangeCount).includes(element)) {
        inputCountOfPeople.classList.add('valid');
        let currentValue = Number(inputCountOfPeople.value);
        if (element.classList.contains('input-num-btn--up') && currentValue < 250) {
            inputCountOfPeople.value = currentValue + 1;
        } else if (element.classList.contains('input-num-btn--down') && currentValue > 0) {
            inputCountOfPeople.value = currentValue - 1;
        }
    }
});

function closeAllPopup() {
    document.querySelectorAll('.popup').forEach((popup) => {
        popup.classList.remove('open');
        setTimeout(() => {
            popup.style.visibility = 'hidden';
        }, 600);
    });
}

// Функція скидання інформації форми

function updateForm(form) {
    const inputs = form.querySelectorAll('.form-input');
    const places = form.querySelectorAll('.seat, .stand-section');

    inputs.forEach(input => {
        input.classList.remove('valid');
        if (input.type !== 'number') {
            input.value = '';
        } else {
            input.value = 0;
        }
    });
    places.forEach(place => place.classList.remove('selected'));
}

// Перевірка введення даних у форми

const allForm = document.querySelectorAll('.form');
const allInputs = document.querySelectorAll('input');
allForm.forEach(form => {
    form.addEventListener('input', event => {
        const element = event.target;
        let userValue = element.value;
        console.log('userValue :>> ', userValue);
        if (Array.from(allInputs).includes(element)) {
            deleteInputError(element);
            if (userValue === '') {
                showInputError('Поле не повинно бути порожнім', element);
            } else if (element.type === 'email') {
                const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                if (!emailPattern.test(userValue)) {
                    showInputError('Email має неправильну структуру', element);
                    return;
                } else {
                    deleteInputError(element);
                }
            } else {
                for (let symbol of userValue) {
                    switch (element.type) {
                        case 'text':
                            if (/[!^%$#@&*()_+.?,:;><|/\\{}+]/.test(symbol)) {
                                showInputError('Поле містить невірні символи', element);
                                return;
                            } else if (symbol === ' ') {
                                showInputError('Поле не повинно містити пропуски', element);
                                return;
                            } else if (typeof Number(symbol) === 'number' && !isNaN(Number(symbol))) {
                                showInputError('Поле не повинно містити цифри', element);
                                return;
                            } else {
                                deleteInputError(element);
                            }
                            break;
                        case 'tel':
                            if (!['+', '-', ' ', '(', ')'].includes(symbol) && !(typeof Number(symbol) === 'number' && !isNaN(Number(symbol)))) {
                                showInputError('Поле містить невірні символи', element);
                                return;
                            } else {
                                deleteInputError(element);
                            }
                            break;
                    }
                }
            }

        }
    });
});

function showInputError(text, el) {
    el.classList.remove('valid');
    const spanError = document.createElement('span');
    spanError.className = 'input-error';
    spanError.textContent = text;
    el.insertAdjacentElement('afterend', spanError);
}

function deleteInputError(el) {
    el.classList.add('valid');
    const errorSpan = el.nextElementSibling;
    if (errorSpan && errorSpan.classList.contains('input-error')) {
        errorSpan.remove();
    }
}

// Відправлення форми з урахуванням відсутності помилок та заповненності полів

allForm.forEach(form => {
    form.addEventListener('submit', event => {
        event.preventDefault();
        const inputsForm = form.querySelectorAll('input');
        const inputsIsValid = Array.from(inputsForm).every(input => input.classList.contains('valid') && input.value.trim() !== '');
        if (inputsIsValid) {

            const numberInput = form.querySelector('input[type="number"]');
            if (numberInput && numberInput.hasAttribute('data-selected-place')) {
                const selectedPlaces = numberInput.dataset.selectedPlace;
                const inputWithPlaces = document.createElement('input');
                inputWithPlaces.type = 'hidden';
                inputWithPlaces.name = '_selected-places';
                inputWithPlaces.value = selectedPlaces;
                numberInput.insertAdjacentElement('afterend', inputWithPlaces);
            }
            closeAllPopup();
            setTimeout(() => {
                form.submit();
                const popup = form.closest('.popup');
                if (popup) {
                    updateForm(popup);
                } else {
                    updateForm(form);
                }

            }, 1000);
            showMessagePopup();
            console.log('Форма відправлена');
        } else {
            console.log('Форма не була відправлена');
        }
    });
});

function showMessagePopup() {
    const popup = document.createElement('div');
    popup.className = 'popup popup--message';
    const popupContainer = document.createElement('div');
    popupContainer.className = 'container popup__container';
    const messageSpan = document.createElement('span');
    messageSpan.textContent = 'Ваша форма була відправлена';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'popup__close-btn btn btn-primary';
    popupContainer.append(messageSpan, closeBtn);
    popup.append(popupContainer);
    document.body.append(popup);

    setTimeout(() => {
        popup.classList.add('open');
    }, 10);

    closeBtn.addEventListener('click', () => {
        popup.classList.remove('open');
        setTimeout(() => {
            popup.remove();
        }, 500);
    });
}
