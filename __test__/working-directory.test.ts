import * as fs from 'fs'
import * as os from 'os'
import * as path from 'path'
import {applyWorkingDirectory} from '../src/working-directory'

describe('applyWorkingDirectory', () => {
  let originalCwd: string

  beforeEach(() => {
    originalCwd = process.cwd()
  })

  afterEach(() => {
    process.chdir(originalCwd)
  })

  test('does nothing when workingDirectory is empty', () => {
    applyWorkingDirectory('')
    expect(process.cwd()).toEqual(originalCwd)
  })

  test('changes process.cwd to a relative or absolute directory', () => {
    const tmpDir = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), 'github-script-wd-'))
    )
    try {
      applyWorkingDirectory(tmpDir)
      expect(process.cwd()).toEqual(tmpDir)

      const nested = path.join(tmpDir, 'sub')
      fs.mkdirSync(nested)
      applyWorkingDirectory('sub')
      expect(process.cwd()).toEqual(nested)
    } finally {
      process.chdir(originalCwd)
      fs.rmSync(tmpDir, {recursive: true, force: true})
    }
  })

  test('throws when workingDirectory does not exist', () => {
    const missing = path.join(os.tmpdir(), 'nonexistent-github-script-dir-9999')
    expect(() => applyWorkingDirectory(missing)).toThrow()
    expect(process.cwd()).toEqual(originalCwd)
  })
})
