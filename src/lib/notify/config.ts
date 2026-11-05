// Server-only. Reads the form notification settings from the environment.
// A value that is missing or still holds the REPLACE_ME placeholder counts as not set.

const PLACEHOLDER = 'REPLACE_ME'

export const readSetting = (name: string): string => {
    const value = (process.env[name] ?? '').trim()

    return value && value !== PLACEHOLDER ? value : ''
}

export const readList = (name: string): string[] => {
    return readSetting(name)
        .split(/[,;\s]+/)
        .map(item => item.trim())
        .filter(Boolean)
}
