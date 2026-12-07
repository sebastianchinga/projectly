import type { PriorityType } from "../types"

export const priorityStyles: Record<PriorityType, string[]> = {
    high: ['inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600', 'h-1.5 w-1.5 rounded-full bg-rose-500'],
    medium: ['inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-600', 'h-1.5 w-1.5 rounded-full bg-amber-500'],
    low: ['inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500', 'h-1.5 w-1.5 rounded-full bg-slate-400']
}
export const statusStyles: { [key: string]: string[] } = {
    pending: ['inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600', 'h-1.5 w-1.5 rounded-full bg-slate-400'],
    inReview: ['inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700', 'h-1.5 w-1.5 rounded-full bg-amber-500'],
    inDevelopment: ['inline-flex shrink-0 items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-700', 'h-1.5 w-1.5 rounded-full bg-indigo-500'],
    completed: ['inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700', 'h-1.5 w-1.5 rounded-full bg-emerald-500']
}
export const priorityList = [
    { name: 'Baja', value: 'low' },
    { name: 'Media', value: 'medium' },
    { name: 'Alta', value: 'high' },
]
export const statusList: Record<'name' | 'value', string>[] = [
    { name: 'Pendiente', value: 'pending' },
    { name: 'En revisión', value: 'inReview' },
    { name: 'En desarrollo', value: 'inDevelopment' },
    { name: 'Completado', value: 'completed' },
]