export default class Player {
  constructor(name, human, gameboard) {
    this.name = name;
    this.human = human;
    this.gameboard = gameboard;
  }

  isHuman() {
    return this.human;
  }

  attack(opponentGameboard, [row, col]) {
    opponentGameboard.receiveAttack([row, col]);
  }

  computerAttack(opponentGameboard) {
    // attack random coordinates
    // check if coords in opponentGameboard.attackedCoordinates
    // if yes, loop back and attack again
    // if no, attack coords

    let validAttack = false;
    let coord;

    while (!validAttack) {
      coord = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];

      // check coords in opponentGameboard.attackedCoordinates array
      const alreadyAttacked = opponentGameboard.attackedCoordinates.some(
        (attackedCoord) =>
          attackedCoord[0] === coord[0] && attackedCoord[1] === coord[1]
      );

      if (!alreadyAttacked) {
        validAttack = true;
      }
    }
    this.attack(opponentGameboard, coord);
  }
}
