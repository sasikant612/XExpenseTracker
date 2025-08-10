import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from './BarChart.module.css'
const BarChartComp = ({data}) => {
  return (
    <div className={styles.container}>
        <h2><i>Top Expenses</i></h2>
        <div className={styles.chart}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" >
                    <XAxis type='number' axisLine={false} display="none" />
                    <YAxis type='category' width={110} dataKey="name" axisLine={false} />
                    <Bar dataKey="value" fill='#8884d8' barSize={25} radius={[0, 10, 10, 0]}/>
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
  )
}

export default BarChartComp