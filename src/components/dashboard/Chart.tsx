import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartProps {
  title: string;
  subtitle?: string;
  type: 'line' | 'bar';
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
    hoverBackgroundColor?: string;
    fill?: boolean;
  }[];
  height?: number;
}

export const Chart: React.FC<ChartProps> = ({
  title,
  subtitle,
  type,
  labels,
  datasets,
  height = 300
}) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          boxWidth: 10,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(17, 25, 40, 0.9)',
        padding: 12,
        bodyFont: {
          size: 12,
        },
        titleFont: {
          size: 14,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          borderDash: [2, 4],
          color: 'rgba(160, 174, 192, 0.2)',
        },
        beginAtZero: true,
      },
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    elements: {
      line: {
        tension: 0.4,
      },
      point: {
        radius: 2,
        hoverRadius: 4,
      },
    },
  };

  const chartData = {
    labels,
    datasets: datasets.map(dataset => {
      let config = {
        ...dataset,
        backgroundColor: dataset.backgroundColor || 'rgba(99, 102, 241, 0.5)',
        borderColor: dataset.borderColor || 'rgb(99, 102, 241)',
        hoverBackgroundColor: dataset.hoverBackgroundColor || 'rgba(99, 102, 241, 0.7)'
      };

      if (type === 'line') {
        return {
          ...config,
          fill: dataset.fill !== undefined ? dataset.fill : true,
          tension: 0.4,
          pointBackgroundColor: dataset.borderColor || 'rgb(99, 102, 241)',
          borderWidth: 2,
        };
      }

      return config;
    }),
  };

  const renderChart = () => {
    if (type === 'line') {
      return <Line data={chartData} options={options} height={height} />;
    }
    return <Bar data={chartData} options={options} height={height} />;
  };

  return (
    <Card className="p-5" animate={false}>
      <div className="mb-3">
        <motion.h3 
          className="text-lg font-semibold text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h3>
        {subtitle && (
          <motion.p 
            className="text-sm text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      <motion.div 
        style={{ height }} 
        className="mt-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {renderChart()}
      </motion.div>
    </Card>
  );
};
