import { Plus, ArrowRightLeft, TrendingUp, PieChart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const QuickActions = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your finances with one click</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
                    <Button
                        variant='outline'
                        className='h-20 flex flex-col gap-2'
                        onClick={() => console.log('Add transaction')}
                    >
                        <Plus className='h-5 w-5' />
                        <span className='text-xs'>Add Transaction</span>
                    </Button>

                    <Button
                        variant='outline'
                        className='h-20 flex flex-col gap-2'
                        onClick={() => console.log('Transfer funds')}
                    >
                        <ArrowRightLeft className='h-5 w-5' />
                        <span className='text-xs'>Transfer</span>
                    </Button>

                    <Button
                        variant='outline'
                        className='h-20 flex flex-col gap-2'
                        onClick={() => console.log('View investments')}
                    >
                        <TrendingUp className='h-5 w-5' />
                        <span className='text-xs'>Investments</span>
                    </Button>

                    <Button
                        variant='outline'
                        className='h-20 flex flex-col gap-2'
                        onClick={() => console.log('View budget')}
                    >
                        <PieChart className='h-5 w-5' />
                        <span className='text-xs'>Budget</span>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
