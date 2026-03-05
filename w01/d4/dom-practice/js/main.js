let titleEl =document.querySelector('#title');
console.log(titleEl);
let pEl = document.querySelector('.cool');
pEl.innerHTML = 'Comments for <strong>Today</strong>';
console.log(pEl);

titleEl.style.textAlign = 'center';
var aEl = document.querySelector('a');
aEl.setAttribute('href','http://www.google.com');


let commentEls = document.querySelectorAll('li.comment');
    for (let commentEl of commentEls) {
        console.log(commentEl);
    };


console.log(commentEls);
