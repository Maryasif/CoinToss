function tosscoin(){
    let result = document.getElementById('result');
    let tossResult = Math.random() < 0.5 ? 'head': 'tails';
    result.textContent = 'Result  ' + tossResult;
}