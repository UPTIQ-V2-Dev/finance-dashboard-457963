import { Bell, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface HeaderProps {
    title: string;
}

export const Header = ({ title }: HeaderProps) => {
    return (
        <header className='h-16 border-b bg-card/50 backdrop-blur-sm px-6'>
            <div className='flex h-full items-center justify-between'>
                <div className='flex items-center gap-4'>
                    <h1 className='text-xl font-semibold text-foreground'>{title}</h1>
                </div>

                <div className='flex items-center gap-4'>
                    {/* Search */}
                    <div className='relative hidden sm:block'>
                        <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                        <Input
                            placeholder='Search...'
                            className='w-64 pl-9'
                        />
                    </div>

                    {/* Notifications */}
                    <Button
                        variant='ghost'
                        size='icon'
                        className='relative'
                    >
                        <Bell className='h-5 w-5' />
                        <span className='absolute -right-1 -top-1 h-2 w-2 rounded-full bg-destructive' />
                    </Button>

                    {/* User Menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant='ghost'
                                className='relative h-8 w-8 rounded-full'
                            >
                                <Avatar className='h-8 w-8'>
                                    <AvatarImage
                                        src='/placeholder-user.jpg'
                                        alt='User'
                                    />
                                    <AvatarFallback>
                                        <User className='h-4 w-4' />
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            className='w-56'
                            align='end'
                            forceMount
                        >
                            <DropdownMenuLabel className='font-normal'>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-sm font-medium leading-none'>John Doe</p>
                                    <p className='text-xs leading-none text-muted-foreground'>john@example.com</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Profile</DropdownMenuItem>
                            <DropdownMenuItem>Settings</DropdownMenuItem>
                            <DropdownMenuItem>Support</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Log out</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
};
