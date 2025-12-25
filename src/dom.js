export const DOMController = {
  renderBoards(playerGameboard, computerGameboard) {
    // render gameboards in HTML
    this.renderBoard(playerGameboard, "player-board");
    this.renderBoard(computerGameboard, "computer-board");
  },

  renderBoard(gameboard, containerId) {
    const container = document.getElementById(containerId);

    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cell = document.createElement("div");
        cell.classList.add("grid-cell");

        cell.dataset.row = row;
        cell.dataset.col = col;

        const hasShip = this.checkForShip(gameboard, row, col);
        if (hasShip) {
          cell.classList.add("ship");
        }

        container.appendChild(cell);
      }
    }
  },

  checkForShip(gameboard, row, col) {
    return gameboard.ships.some((shipObj) =>
      shipObj.coordinates.some((coord) => coord[0] === row && coord[1] === col)
    );
  },

  updateDisplay() {
    // refresh UI
    console.log("Display will be updated here");
  },
};
