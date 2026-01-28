const $ = document;

function getElementByClass (elem) {
    return $.querySelector(`.${elem}`)
}

function getAllElementsByClass (elem) {
    return $.querySelectorAll(elem);
}

const months = {
    1 : 31,
    2 : 28, 
    3 : 31,
    4 : 30, 
    5 : 31,
    6 : 30,
    7 : 31,
    8 : 31, 
    9 : 30, 
    10 : 31,
    11 : 30,
    12 : 31,
}

// dom elements;
const date_inputs = getAllElementsByClass(".date-input");
const valid_errors = getAllElementsByClass(".valid-error");
const empty_errors = getAllElementsByClass(".empty-error");
const calculate_btn = getElementByClass("btn-container");
const date_spans = getAllElementsByClass(".date-span");
const user_age_year = getElementByClass("user-year");
const user_age_month = getElementByClass("user-month");
const user_age_day = getElementByClass("user-day");
const error_containers = [].concat(Array.from(valid_errors), Array.from(empty_errors));
// inputs length management
date_inputs.forEach(input_elem =>{
    input_elem.addEventListener('input', (event)=> {
        inputs_length(event.target)
    })
})

function inputs_length (target_input) {
    const current_value = target_input.value;
    switch (target_input.id) {
        case 'year':
            if(current_value.length > 3) {
                target_input.value = current_value.slice(0,4);
            }
            break;
        default:
            if(current_value.length > 1) {
                target_input.value = current_value.slice(0,2)
            }
            
    }
}


// errors management
calculate_btn.addEventListener('click', ()=> {
    // valid date
    const user_birthday = {}
    date_inputs.forEach((input_elem, index) => {
        user_birthday[input_elem.id] = input_elem.value
    })
    if(valid_date_checking(user_birthday)){
        console.log('entered');
        
        calculate_user_age(user_birthday);
    }
})

function valid_date_checking (user_birthday) {
    error_containers.forEach(error => error.classList.add('hidden'))
    const day = Number(user_birthday.day);
    const month = Number(user_birthday.month);
    const year = Number(user_birthday.year);
    if(day == 0 && month == 0 && year == 0) {
        empty_errors.forEach(error => error.classList.remove("hidden"));
        return false;
    }
    else {
        empty_errors.forEach(error => error.classList.add('hidden'));
        if(year <= 2026 && year > 0) {
            valid_errors[2].classList.add('hidden');
            if(month in months) {
                valid_errors[1].classList.add('hidden');
                if(day > months[month]) {
                    valid_errors[0].classList.remove('hidden');
                }
                else {
                    valid_errors[0].classList.add('hidden');
                }
            }
            else {
                valid_errors[1].classList.remove('hidden');
            }
        }
        else {
            valid_errors[2].classList.remove('hidden');
        }
    }
    return error_containers.every(error => error.classList.contains("hidden")) ? true : false;
}


// calculate user age 
function calculate_user_age (user_birthday) {
    const current_date = calculate_today_date();
    let user_year = current_date.year - user_birthday.year;
    let user_month = current_date.month - user_birthday.month;
    let user_day = current_date.day - user_birthday.day;

    if (user_day < 0) {
        user_month--;
        const prevMonth = current_date.month - 1 === 0 ? 12 : current_date.month - 1;
        const daysInPrevMonth = months[prevMonth - 1];
        user_day += daysInPrevMonth;
    }

    if (user_month < 0) {
        user_year--;
        user_month += 12;
    }
    user_age_year.textContent = user_year;
    user_age_month.textContent = user_month;
    user_age_day.textContent = user_day;

}

function calculate_today_date () {
    const today_date = {};
    today_date.full = new Date();
    today_date.day = +String(today_date.full).substr(8,2);
    today_date.month = today_date.full.getMonth() + 1;
    today_date.year = today_date.full.getFullYear();  
    return today_date;
}

let user_1 = {
    year : 1995,
    day : 22,
    month : 3
}
