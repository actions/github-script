import * as path from 'path'

export function applyWorkingDirectory(workingDirectory: string): void {
  if (!workingDirectory) {
    return
  }

  process.chdir(path.resolve(workingDirectory))
}
