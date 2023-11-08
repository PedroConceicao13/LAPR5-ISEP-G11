import 'reflect-metadata';
// @ts-ignore
import assert from 'assert';
import {Passage} from '../../../src/domain/passage/passage';
import {UniqueEntityID} from '../../../src/core/domain/UniqueEntityID';


describe('Passage', () => {

  it ('should return a valid passage', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    assert(passage.isSuccess);
  });

  it ('should return a valid passage with id', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    assert(passage.getValue().id !== undefined);

  });

  it ('should return floorAId of passage', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    assert(passage.getValue().floorAId === 'ola');
  });

  it ('should return floorBId of passage', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    assert(passage.getValue().floorBId === 'adeus');
  });

  it (' should set floorAId of passage', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    passage.getValue().floorAId = 'adeus';

    assert(passage.getValue().floorAId === 'adeus');
  });

  it (' should set floorBId of passage', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    passage.getValue().floorBId = 'ola';

    assert(passage.getValue().floorBId === 'ola');

    });

  it ('should edit passage', async () => {
    const passageDTO = {
      floorAId: 'ola',
      floorBId: 'adeus',
    };

    const passage = Passage.create(passageDTO);

    const passageDTO2 = {
      floorAId: 'adeus',
      floorBId: 'ola',
    };

    passage.getValue().edit(passageDTO2);

    assert(passage.getValue().floorAId === 'adeus' && passage.getValue().floorBId === 'ola');

    });

  it('should return fail when arguments are null of undefined ' , async () => {
    const passageDTO = {
      floorAId: undefined,
      floorBId: undefined,
    };

    const passage = Passage.create(passageDTO);
    assert(passage.isFailure);

  });









});
