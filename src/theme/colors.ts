export const colors = {
    blue: '#1E3A8A',
    blueMid: '#3B82F6',
    blueLight: '#DBEAFE',
    sky: '#38BDF8',

    // Neutros
    gray: '#F8FAFC',
    gray2: '#E2E8F0',
    gray3: '#94A3B8',
    gray4: '#64748B',
    text: '#0F172A',

    white: '#FFFFFF',
    black: '#000000',
} as const;

export const gradients = {
    hero: ['#1E3A8A', '#1e5fa8', '#38BDF8'] as const,
    avatar: ['#38BDF8', '#1E3A8A'] as const,
    card1: ['#1E3A8A', '#0ea5e9', '#38BDF8'] as const,
    card2: ['#065f46', '#059669', '#34d399'] as const,
    profile: ['#1E3A8A', '#2563EB'] as const,
} as const;

export const radius = {
    sm: 10,
    md: 16,
    lg: 24,
    full: 9999,
} as const;

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
} as const;
