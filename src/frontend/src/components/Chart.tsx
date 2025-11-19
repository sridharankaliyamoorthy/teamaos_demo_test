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
  ChartOptions,
  ChartData,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

type ChartType = "bar" | "line";

export interface ChartProps {
  type?: ChartType;
  data: ChartData<"bar" | "line">;
  options?: ChartOptions<"bar" | "line">;
  height?: number;
}

export const Chart = ({ type = "bar", data, options, height = 260 }: ChartProps) => {
  if (type === "line") {
    return <Line height={height} data={data as ChartData<"line">} options={options as ChartOptions<"line">} />;
  }
  return <Bar height={height} data={data as ChartData<"bar">} options={options as ChartOptions<"bar">} />;
};

export default Chart;

