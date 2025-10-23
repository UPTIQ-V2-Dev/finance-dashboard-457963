import { Home, Wallet, ArrowRightLeft, PieChart, FileText, Settings, ChevronsUpDown, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader
} from '@/components/ui/sidebar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const navigation = [
    {
        title: 'Overview',
        items: [
            {
                title: 'Dashboard',
                url: '/',
                icon: Home
            },
            {
                title: 'Accounts',
                url: '/accounts',
                icon: Wallet
            }
        ]
    },
    {
        title: 'Transactions',
        items: [
            {
                title: 'Transactions',
                url: '/transactions',
                icon: ArrowRightLeft
            },
            {
                title: 'Budget',
                url: '/budget',
                icon: PieChart
            }
        ]
    },
    {
        title: 'Analytics',
        items: [
            {
                title: 'Reports',
                url: '/reports',
                icon: FileText
            }
        ]
    },
    {
        title: 'Settings',
        items: [
            {
                title: 'Settings',
                url: '/settings',
                icon: Settings
            }
        ]
    }
];

export const AppSidebar = () => {
    const location = useLocation();

    return (
        <Sidebar variant='inset'>
            <SidebarHeader>
                <div className='flex items-center gap-2 px-3 py-2'>
                    <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
                        <PieChart className='h-4 w-4' />
                    </div>
                    <h2 className='text-lg font-semibold'>FinDash</h2>
                </div>
            </SidebarHeader>

            <SidebarContent>
                {navigation.map(group => (
                    <SidebarGroup key={group.title}>
                        <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {group.items.map(item => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={location.pathname === item.url}
                                        >
                                            <Link
                                                to={item.url}
                                                className='flex items-center gap-2'
                                            >
                                                <item.icon className='h-4 w-4' />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton
                                    size='lg'
                                    className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
                                >
                                    <Avatar className='h-8 w-8 rounded-lg'>
                                        <AvatarImage
                                            src='/placeholder-user.jpg'
                                            alt='John Doe'
                                        />
                                        <AvatarFallback className='rounded-lg'>JD</AvatarFallback>
                                    </Avatar>
                                    <div className='grid flex-1 text-left text-sm leading-tight'>
                                        <span className='truncate font-semibold'>John Doe</span>
                                        <span className='truncate text-xs'>john@example.com</span>
                                    </div>
                                    <ChevronsUpDown className='ml-auto size-4' />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                className='w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg'
                                side='bottom'
                                align='end'
                                sideOffset={4}
                            >
                                <DropdownMenuItem>
                                    <span>Account</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <span>Billing</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <LogOut className='mr-2 h-4 w-4' />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
};
