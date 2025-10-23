import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { formatCurrency } from '@/utils/currency';
import type { ExpenseTrend } from '@/types/dashboard';

interface ExpenseChartProps {
    data: ExpenseTrend[];
}

const chartConfig = {
    amount: {
        label: 'Amount',
        color: 'hsl(var(--chart-1))'
    }
};

export const ExpenseChart = ({ data }: ExpenseChartProps) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Expense Trends</CardTitle>
                <CardDescription>Monthly spending over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <ResponsiveContainer
                        width='100%'
                        height={300}
                    >
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient
                                    id='fillAmount'
                                    x1='0'
                                    y1='0'
                                    x2='0'
                                    y2='1'
                                >
                                    <stop
                                        offset='5%'
                                        stopColor='hsl(var(--chart-1))'
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset='95%'
                                        stopColor='hsl(var(--chart-1))'
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey='month'
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                className='text-xs text-muted-foreground'
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={value => formatCurrency(value).replace('$', '$')}
                                className='text-xs text-muted-foreground'
                            />
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator='line' />}
                                labelFormatter={label => `${label} 2024`}
                                formatter={value => [formatCurrency(value as number), 'Expenses']}
                            />
                            <Area
                                dataKey='amount'
                                type='natural'
                                fill='url(#fillAmount)'
                                fillOpacity={0.4}
                                stroke='hsl(var(--chart-1))'
                                strokeWidth={2}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    );
};
