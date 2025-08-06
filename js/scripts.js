const blinkTextElements = document.querySelectorAll('.blink--text');
console.log(blinkTextElements);


blinkTextElements.forEach((blinkTextElement,index) => {
    blinkTextElement.style.animationDelay = `${index * 1}s`
})
