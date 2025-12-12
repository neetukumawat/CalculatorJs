let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

// Handle button clicks
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        handleInput(e.target.innerHTML);
    });
});

// Handle keyboard input
document.addEventListener('keydown', (e) => {
    const key = e.key;

    if ((key >= '0' && key <= '9') || ['+', '-', '*', '/', '.', '%'].includes(key)) {
        string += key;
        input.value = string;
    } else if (key === 'Enter') {
        e.preventDefault();
        try {
            string = eval(string).toString(); 
            input.value = string;
        } catch {
            input.value = "Error";
            string = "";
        }
    } else if (key === 'Backspace') {
        e.preventDefault();
        string = string.toString().slice(0, -1); 
        input.value = string;
    } else if (key === 'Escape') {
        string = "";
        input.value = string;
    }
});

// Handle button logic
function handleInput(value) {
    if (value === '=') {
        try {
            string = eval(string).toString(); 
            input.value = string;
        } catch {
            input.value = "Error";
            string = "";
        }
    } else if (value === 'AC') {
        string = "";
        input.value = string;
    } else if (value === 'DEL') {
        string = string.toString().slice(0, -1);
        input.value = string;
    } else {
        string += value;
        input.value = string;
    }
}
