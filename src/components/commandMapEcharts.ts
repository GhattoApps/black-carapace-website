import { init, use } from "echarts/core";
import { LinesChart, EffectScatterChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

use([LinesChart, EffectScatterChart, GridComponent, TooltipComponent, CanvasRenderer]);

export { init };
