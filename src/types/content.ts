export interface Service { id: string; name: string; icon: 'site' | 'app' | 'redesign'; description: string; benefits: string[]; features: string[]; message: string }
export interface Package { name: string; price: number | null; type: 'fixed' | 'starting'; summary: string; pages: number | null; features: string[]; login: string; admin: string; database: string }
export interface Block { title: string; text: string }
