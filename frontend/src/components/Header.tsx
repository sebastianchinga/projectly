export default function Header() {
    return (
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                {/* Logotipo del sistema */}
                <a
                    href="#"
                    className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-600 text-white shadow-sm">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.9"
                            stroke="currentColor"
                            className="h-5 w-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 8.25L12 3.75l8.25 4.5L12 12.75 3.75 8.25zM3.75 12L12 16.5l8.25-4.5M3.75 15.75L12 20.25l8.25-4.5"
                            />
                        </svg>
                    </span>
                    <span className="text-lg font-semibold tracking-tight text-slate-900">
                        Projectly
                    </span>
                </a>
                {/* Menú de usuario */}
                <div id="contenedorUsuario" className="relative">
                    <button
                        id="btnUsuario"
                        type="button"
                        aria-haspopup="true"
                        aria-expanded="false"
                        aria-controls="menuUsuario"
                        className="flex items-center gap-2 rounded-full p-1 pr-1.5 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                            MG
                        </span>
                        <span className="hidden text-left sm:block">
                            <span className="block text-sm font-medium leading-tight text-slate-800">
                                María González
                            </span>
                            <span className="block text-xs leading-tight text-slate-500">
                                Administradora
                            </span>
                        </span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200"
                            data-chevron=""
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                            />
                        </svg>
                    </button>
                    {/* Opciones desplegables */}
                    <div
                        id="menuUsuario"
                        className="absolute right-0 mt-2 hidden w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
                    >
                        <div className="border-b border-slate-100 px-4 py-3">
                            <p className="text-sm font-semibold text-slate-900">María González</p>
                            <p className="truncate text-xs text-slate-500">
                                maria.gonzalez@projectly.com
                            </p>
                        </div>
                        <div className="p-1.5">
                            <a
                                href="#"
                                data-accion-usuario="perfil"
                                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.8"
                                    stroke="currentColor"
                                    className="h-4 w-4 text-slate-400"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                                    />
                                </svg>
                                Ver perfil
                            </a>
                            <button
                                type="button"
                                data-accion-usuario="logout"
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-rose-600 transition hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.8"
                                    stroke="currentColor"
                                    className="h-4 w-4"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
                                    />
                                </svg>
                                Cerrar sesión
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>

    )
}
