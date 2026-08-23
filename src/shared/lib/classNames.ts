type Mods = Record<string, string | boolean>;

export function classNames(
    cls: string,
    mods: Mods = {},
    additional: string[] = [],
): string {
    return [
        cls,
        ...Object.entries(mods)
            .filter(([_, bool]) => Boolean(bool))
            .map(([clsName, bool]) => clsName),
        ...additional.filter(Boolean),
    ].join(' ');
}
