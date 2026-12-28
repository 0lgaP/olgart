import React from "react";

export const Performance = ({ title, items }) => {
  return (
    <div>
      <h3>{title}</h3>

      <table className="service__table">
        <colgroup>
          <col style={{ width: "66.67%" }} />
          <col style={{ width: "33.33%" }} />
        </colgroup>

        <thead>
          <tr>
            <th>Service</th>
            <th>Estimate</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.service}</td>
              <td>${item.estimate.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
