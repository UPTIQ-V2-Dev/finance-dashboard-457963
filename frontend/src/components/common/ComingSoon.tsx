import { Construction } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ComingSoonProps {
    title: string;
    description?: string;
}

export const ComingSoon = ({ title, description }: ComingSoonProps) => {
    return (
        <div className='flex items-center justify-center min-h-[400px]'>
            <Card className='w-full max-w-md text-center'>
                <CardHeader>
                    <div className='mx-auto mb-4 rounded-full bg-muted p-3 w-fit'>
                        <Construction className='h-6 w-6 text-muted-foreground' />
                    </div>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>
                        {description || 'This feature is currently under development and will be available soon.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className='text-sm text-muted-foreground'>
                        Thank you for your patience as we work to bring you the best experience.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};
