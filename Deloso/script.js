
const character = document.getElementById('character');
let posX = 0;
let posY = 0;
const speed = 10;

function moveCharacter(deltaX, deltaY) {
  posX += deltaX;
  posY += deltaY;

  character.style.left = posX + 'px';
  character.style.top = posY + 'px';
}