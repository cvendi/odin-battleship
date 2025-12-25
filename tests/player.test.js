import Player from "../player";
import Gameboard from "../gameboard";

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
