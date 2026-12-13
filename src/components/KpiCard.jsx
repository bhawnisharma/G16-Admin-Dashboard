// Owner: Harshpreet - KPI card

import { memo } from "react";
import Icon from "./Icons.jsx";
import { Sparkline } from "./Charts.jsx";
import useCountUp from "../hooks/useCountUp.js";

function KpiCard({ label, value, trend, icon = "trend", tone = "accent", spark }) {
  const isUp = trend >= 0;
  const shown = useCountUp(value);

  return (
    <div className={`kpi-card kpi-card--${tone} spot`}>
      <div className="kpi-card__top">
        <p className="kpi-card__label">{label}</p>
        <span className="kpi-card__icon">
          <Icon name={icon} size={17} />
        </span>
      </div>
      <div className="kpi-card__row">
        <h2 className="kpi-card__value">{shown}</h2>
        <span className={`kpi-card__trend ${isUp ? "kpi-card__trend--up" : "kpi-card__trend--down"}`}>
          {isUp ? "▲" : "▼"} {Math.abs(trend)}%
        </span>
      </div>
      {spark && <Sparkline data={spark} color={`var(--${tone})`} />}
    </div>
  );
}

export default memo(KpiCard);
