import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome to ScoutMe Makata" />
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] px-6 text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <div className="mb-6 text-center">
                    <h1 className="text-4xl font-semibold tracking-tight">ScoutMe Makata</h1>
                    <p className="mt-3 text-base text-[#706f6c] dark:text-[#8a8a85]">
                        Welcome! We're glad you're here.
                    </p>
                </div>

                <div className="flex gap-3">
                    {auth.user ? (
                        <Link
                            href={dashboard()}
                            className="rounded-sm border border-[#19140035] px-5 py-1.5 text-sm hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={login()}
                                className="rounded-sm border border-[#19140035] px-5 py-1.5 text-sm hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                            >
                                Log in
                            </Link>
                            {canRegister && (
                                <Link
                                    href={register()}
                                    className="rounded-sm bg-[#1b1b18] px-5 py-1.5 text-sm text-white hover:bg-[#3b3b38] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#d4d4cf]"
                                >
                                    Get started
                                </Link>
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
