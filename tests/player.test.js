import Player from "../src/player";
import Gameboard from "../src/gameboard";
import Ship from "../src/ship";

test("player is human", () => {
  const player = new Player("Cody", (human = true));

  expect(player.isHuman()).toBe(true);
});

test("player is computer", () => {
  const player = new Player("PC", (human = false));

  expect(player.isHuman()).toBe(false);
});

test("player has gameboard", () => {
  const gameboard = new Gameboard();
  const player = new Player("Cody", (human = true), gameboard);

  expect(player.gameboard).not.toBe(undefined);
});

test("human player misses attack on computer gameboard", () => {
  const humanGameboard = new Gameboard();
  const computerGameboard = new Gameboard();

  const humanPlayer = new Player("Cody", true, humanGameboard);
  const computerPlayer = new Player("PC", false, computerGameboard);

  humanPlayer.attack(computerGameboard, [0, 0]);
  expect(computerPlayer.gameboard.missedAttacks).toContainEqual([0, 0]);
});

test("human player attack hits ship on computer gameboard", () => {
  const humanGameboard = new Gameboard();
  const computerGameboard = new Gameboard();

  const humanPlayer = new Player("Cody", true, humanGameboard);

  const ship = new Ship(3);
  computerGameboard.placeShip(ship, [0, 0], "horizontal");

  humanPlayer.attack(computerGameboard, [0, 0]);
  expect(ship.hits).toBe(1);
});

test("computer can attack random coordinates on player gameboard", () => {
  const humanGameboard = new Gameboard();
  const computerGameboard = new Gameboard();
  const computerPlayer = new Player("PC", false, computerGameboard);

  computerPlayer.computerAttack(humanGameboard);

  expect(humanGameboard.attackedCoordinates.length).toBe(1);
});
