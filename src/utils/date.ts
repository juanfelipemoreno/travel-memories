export function formatMemoryDate(value: string | null | undefined, options: Intl.DateTimeFormatOptions) {
    if (!value) {
        return 'Fecha no disponible';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Fecha no disponible';
    }

    return new Intl.DateTimeFormat('es-CO', options).format(date);
}
