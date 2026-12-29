const { join } = require('path');

const folquire = require('../src');

describe('#Folquire module', () => {
  test('Should require an folder synchronously', () => {
    const result = folquire(join(__dirname, 'folder'));

    expect(result).toStrictEqual({
      add: require('./folder/add'),
      subtract: require('./folder/subtract'),
      multiply: require('./folder/multiply'),
      divide: require('./folder/divide'),
      consoleLog: require('./folder/console-log'),
    });
  });

  test('Should require an folder asynchronously', async () => {
    const result = await folquire(join(__dirname, 'folder'), { async: true });

    expect(result).toStrictEqual({
      add: require('./folder/add'),
      subtract: require('./folder/subtract'),
      multiply: require('./folder/multiply'),
      divide: require('./folder/divide'),
      consoleLog: require('./folder/console-log'),
    });
  });

  test('Should reject a non-string folder before starting async work', () => {
    expect(() => folquire(123, { async: true }))
      .toThrowError(new TypeError('Folder must be a string'));
  });

  test('Should reject a non-boolean async option', () => {
    expect(() => folquire(__dirname, { async: 'true' }))
      .toThrowError(new TypeError('Async must be a boolean'));
  });

  describe('Parameter \'ignore\'', () => {
    test('Should throw an error when \'ignore\' is not an array', () => {
      expect(() => {
        folquire(join(__dirname, 'folder'), { async: true, ignore: 123 });
      }).toThrowError(new TypeError('Ignore must be an array'));
    });

    test('Should not import the modules specified in \'ignore\' parameter', () => {
      const result = folquire(join(__dirname, 'folder'), { ignore: ['add.js'] });

      expect(result).not.toHaveProperty('add', require('./folder/add'));
    });
  });
});
