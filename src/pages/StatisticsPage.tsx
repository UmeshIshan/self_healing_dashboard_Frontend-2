import React from 'react';
import { Card } from '../components/ui/Card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend } from
'recharts';
import { CheckCircle2, XCircle, Clock, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
const barData = [
{
  name: 'Mon',
  passed: 45,
  failed: 5
},
{
  name: 'Tue',
  passed: 52,
  failed: 3
},
{
  name: 'Wed',
  passed: 48,
  failed: 8
},
{
  name: 'Thu',
  passed: 61,
  failed: 2
},
{
  name: 'Fri',
  passed: 55,
  failed: 4
},
{
  name: 'Sat',
  passed: 30,
  failed: 1
},
{
  name: 'Sun',
  passed: 35,
  failed: 2
}];

const pieData = [
{
  name: 'Passed',
  value: 326
},
{
  name: 'Failed',
  value: 25
},
{
  name: 'Skipped',
  value: 12
}];

const COLORS = ['#10b981', '#ef4444', '#f59e0b'];
const MetricCard = ({ title, value, subtext, icon: Icon, color }: any) =>
<Card className="flex items-center p-6">
    <div className={`p-4 rounded-full ${color} bg-opacity-10 mr-4`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtext}</p>
    </div>
  </Card>;

export function StatisticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="text-slate-500">
          Overview of test performance and stability
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}>

          <MetricCard
            title="Pass Rate"
            value="92.8%"
            subtext="+2.4% from last week"
            icon={CheckCircle2}
            color="bg-emerald-500" />

        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}>

          <MetricCard
            title="Fail Rate"
            value="7.2%"
            subtext="-1.1% from last week"
            icon={XCircle}
            color="bg-red-500" />

        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.3
          }}>

          <MetricCard
            title="Avg Duration"
            value="4m 12s"
            subtext="0.5s faster than avg"
            icon={Clock}
            color="bg-blue-500" />

        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4
          }}>

          <MetricCard
            title="Total Runs"
            value="1,248"
            subtext="Last 30 days"
            icon={Activity}
            color="bg-purple-500" />

        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="h-[400px] flex flex-col">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Weekly Execution Trends
          </h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0
                }}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b'
                  }}
                  dy={10} />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b'
                  }} />

                <Tooltip
                  cursor={{
                    fill: '#f1f5f9'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />

                <Legend
                  iconType="circle"
                  wrapperStyle={{
                    paddingTop: '20px'
                  }} />

                <Bar
                  dataKey="passed"
                  name="Passed"
                  stackId="a"
                  fill="#10b981"
                  radius={[0, 0, 4, 4]}
                  barSize={32} />

                <Bar
                  dataKey="failed"
                  name="Failed"
                  stackId="a"
                  fill="#ef4444"
                  radius={[4, 4, 0, 0]}
                  barSize={32} />

              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="h-[400px] flex flex-col">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Test Status Distribution
          </h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value">

                  {pieData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    strokeWidth={0} />

                  )}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />

                <Legend
                  verticalAlign="middle"
                  align="right"
                  layout="vertical"
                  iconType="circle" />

              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>);

}