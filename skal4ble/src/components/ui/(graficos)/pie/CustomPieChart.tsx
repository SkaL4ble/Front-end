"use client";

import React, { useEffect, useRef, useState } from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import {
  ChartsTooltipContainer,
  useItemTooltip,
} from "@mui/x-charts/ChartsTooltip";
import styles from "./CustomPieChart.module.css";

export interface PieDataItem {
  id: string | number;
  value: number;
  label: string;
  color?: string;
}

interface CustomPieChartProps {
  data: PieDataItem[];
  width?: number;
  height?: number;
  hideLegend?: boolean;
}

const SKAL4BLE_COLORS = [
  "#390c88", // --roxo-escuro1
  "#710ec8", // --roxo-escuro3
  "#f9ee72", // --amarelo1
  "#1cda88", // --verde
  "#9660e0", // --roxo-claro1
  "#f2381f", // --vermelho
];

// O tooltip do MUI tipa o valor como união de formatos; nas pizzas é sempre numérico.
const toPercentNumber = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (value && typeof value === "object" && "value" in value) {
    const inner = (value as { value?: unknown }).value;
    if (typeof inner === "number") return inner;
  }
  return 0;
};

const formatPercent = (value: unknown) =>
  `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(toPercentNumber(value))}%`;

// Só mostra tecnologia com percentual real: descarta null, undefined, NaN, 0 e
// valores que, arredondados para 1 casa (como são exibidos), virariam "0%".
const temPercentual = (item: PieDataItem): boolean =>
  typeof item.value === "number" &&
  Number.isFinite(item.value) &&
  Math.round(item.value * 10) / 10 > 0;

function PieTooltipContent() {
  const tooltipData = useItemTooltip();

  if (!tooltipData) {
    return null;
  }

  return (
    <ChartsTooltipContainer trigger="item">
      <div className={styles.pieTooltip}>
        <span
          className={styles.pieTooltipMark}
          style={{ backgroundColor: tooltipData.color }}
          aria-hidden="true"
        />
        <span className={styles.pieTooltipLabel}>{tooltipData.label}</span>
        <span className={styles.pieTooltipValue}>
          {formatPercent(tooltipData.value)}
        </span>
      </div>
    </ChartsTooltipContainer>
  );
}

export function CustomPieChart({
  data,
  width,
  height,
  hideLegend = false,
}: CustomPieChartProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 360, height: 320 });

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;

    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({
          width: Math.floor(rect.width),
          height: Math.floor(rect.height),
        });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Remove tecnologias com percentual nulo ou 0 antes de qualquer cálculo
  const visibleData = data.filter(temPercentual);

  const availableWidth = width ?? containerSize.width;
  const availableHeight = height ?? containerSize.height;

  // Reserva a altura real ocupada pelas linhas de pílulas da legenda
  const isCompact = availableHeight < 420;
  const legendRows = hideLegend ? 0 : Math.max(1, Math.ceil(visibleData.length / 2));
  const legendHeight = hideLegend
    ? 0
    : legendRows * (isCompact ? 38 : 48) + (legendRows - 1) * 10 + 16;

  // Desconta a legenda e calcula o raio máximo que cabe sem estourar
  const maxSvgHeight = Math.max(110, availableHeight - legendHeight - 8);
  const maxRadius = Math.min(
    (availableWidth - 16) / 2,
    (maxSvgHeight - 8) / 2
  );

  const outerRadius = Math.max(64, Math.min(165, Math.floor(maxRadius)));
  const innerRadius = Math.max(26, Math.round(outerRadius * 0.36));
  const pieSvgHeight = outerRadius * 2 + 12;

  const formattedData = visibleData.map((item, index) => ({
    ...item,
    color: item.color ?? SKAL4BLE_COLORS[index % SKAL4BLE_COLORS.length],
  }));

  // O wrapper (e o ref do ResizeObserver) continua sempre montado,
  // mesmo sem dados, para o gráfico medir certo quando os dados chegarem.
  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      {formattedData.length === 0 ? (
        <p>Nenhuma tecnologia encontrada.</p>
      ) : (
        <>
          <PieChart
            className={styles.chart}
            width={availableWidth}
            height={pieSvgHeight}
            hideLegend={true}
            margin={{ top: 6, right: 6, bottom: 6, left: 6 }}
            series={[
              {
                data: formattedData,
                labelMarkType: "circle",
                innerRadius,
                outerRadius,
                paddingAngle: 3,
                cornerRadius: 5,
                startAngle: 0,
                endAngle: 360,
                valueFormatter: (item) => formatPercent(item.value),
                highlightScope: { fade: "global", highlight: "item" },
              },
            ]}
            slots={{ tooltip: PieTooltipContent }}
          />

          {!hideLegend && (
            <div className={styles.technologyTable} aria-label="Percentual por tecnologia">
              {formattedData.map((item) => {
                const percentual = Math.min(100, Math.max(0, item.value));

                return (
                  <div className={styles.technologyRow} key={item.id}>
                    <div className={styles.technologyRowHeader}>
                      <span className={styles.technologyName}>
                        <span
                          className={styles.technologyMark}
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        {item.label}
                      </span>
                      <span className={styles.technologyValue}>
                        {formatPercent(percentual)}
                      </span>
                    </div>
                    <div className={styles.technologyTrack} aria-hidden="true">
                      <div
                        className={styles.technologyFill}
                        style={{
                          width: `${percentual}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}