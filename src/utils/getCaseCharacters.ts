import type { Case, Character } from '../data/types';
import { cast } from '../data/cast';

export const getCaseCharacters = (gameCase: Case) => {
  const characterIds = gameCase.suspects.map((suspect) => suspect.characterId);

  if (gameCase.witnesses) {
    gameCase.witnesses.forEach((witness) =>
      characterIds.push(witness.characterId)
    );
  }

  const characters = cast.filter((character) =>
    characterIds.includes(character.id)
  );

  return characters;
};

export const getVictimCharacter = (gameCase: Case): Character | undefined => {
  return cast.find((character) => character.id === gameCase.victim);
};
