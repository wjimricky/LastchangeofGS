import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {
  renderCategoryPieChart,
  type CategoryPieOptions,
  type CategorySlice,
} from './charts/categoryPieChart.ts';
import {
  renderMarginLineChart,
  type MarginLineOptions,
  type MarginSeries,
} from './charts/MarginLineRechart.tsx';
import {
  renderPurchasePriceChart,
  type PurchasePriceChartOptions,
  type PurchasePriceSeries,
} from './charts/PurchasePriceRechart.tsx';
import {
  renderBudgetStackedChart,
  type BudgetStackedChartOptions,
  type BudgetStackedRow,
} from './charts/BudgetStackedBarRechart.tsx';

declare global {
  interface Window {
    renderCategoryPieChart?: (
      container: HTMLElement | null,
      data: CategorySlice[],
      options?: CategoryPieOptions,
    ) => void;
    renderMarginLineChart?: (
      container: HTMLElement | null,
      series: MarginSeries[],
      options?: MarginLineOptions,
    ) => void;
    renderPurchasePriceChart?: (
      container: HTMLElement | null,
      series: PurchasePriceSeries[],
      options?: PurchasePriceChartOptions,
    ) => void;
    renderBudgetStackedChart?: (
      container: HTMLElement | null,
      rows: BudgetStackedRow[],
      options?: BudgetStackedChartOptions,
    ) => void;
    __onD3PieReady?: () => void;
    __onD3MarginReady?: () => void;
    __onD3ProdPriceReady?: () => void;
    __onBudgetChartReady?: () => void;
  }
}

window.renderCategoryPieChart = renderCategoryPieChart;
window.renderMarginLineChart = renderMarginLineChart;
window.renderPurchasePriceChart = renderPurchasePriceChart;
window.renderBudgetStackedChart = renderBudgetStackedChart;
if (typeof window.__onD3PieReady === 'function') {
  window.__onD3PieReady();
}
if (typeof window.__onD3MarginReady === 'function') {
  window.__onD3MarginReady();
}
if (typeof window.__onD3ProdPriceReady === 'function') {
  window.__onD3ProdPriceReady();
}
if (typeof window.__onBudgetChartReady === 'function') {
  window.__onBudgetChartReady();
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
