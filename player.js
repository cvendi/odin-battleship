export default class Player {
  constructor(name, human, gameboard) {
    this.name = name;
    this.human = human;
    this.gameboard = gameboard;
  }

  isHuman() {
    return this.human;
  }
}
